const NUI_ORIGIN = 'https://americasm-nui.local';

// Starts at 1, so a reply to a message without `reqId` (0 by default) never matches a call of ours.
let nextReqId = 1;

/**
 * Why a NUI callback rejected: `failed` when the handler failed, `refused` when AmericasM refused
 * the call and no handler ran, `timeout` when no reply arrived in time, `unavailable` when the page
 * isn't running inside the game (opened on its own, such as from the Vite dev server).
 */
export type AmericasmNuiErrorReason = 'failed' | 'refused' | 'timeout' | 'unavailable';

/**
 * A NUI callback that failed, was refused or got no reply in time. `status` is set only when it was
 * refused (403, 404 or 503); `data` describes the error, when AmericasM gives one.
 */
export class AmericasmNuiError extends Error {
  readonly callback: string;
  readonly reason: AmericasmNuiErrorReason;
  readonly status: 403 | 404 | 503 | undefined;
  readonly data: unknown;

  constructor(
    callback: string,
    reason: AmericasmNuiErrorReason,
    message: string,
    status?: 403 | 404 | 503,
    data?: unknown
  ) {
    super(message);
    this.name = 'AmericasmNuiError';
    this.callback = callback;
    this.reason = reason;
    this.status = status;
    this.data = data;
  }
}

/**
 * The arguments after the callback name: `payload`, then `timeoutMs`. `payload` is optional when
 * `{}` fits it, as for a callback that declares none, the same rule as `AmericasmNuiCallback`.
 */
export type AmericasmNuiArgs<Name extends AmericasmNuiCallbackName> =
  Record<string, never> extends AmericasmNuiPayload<Name>
    ? [payload?: AmericasmNuiPayload<Name>, timeoutMs?: number]
    : [payload: AmericasmNuiPayload<Name>, timeoutMs?: number];

/**
 * Calls the handler that a client script registered with `RegisterNUICallback` and resolves with
 * what it passed to `cb`. Rejects with an `AmericasmNuiError` when the call fails, is refused or
 * gets no reply within `timeoutMs` (65 seconds by default): AmericasM waits up to 60 seconds for
 * `cb`, and a message over 64 KiB gets no reply at all. Outside the game it rejects at once with
 * reason `unavailable`.
 */
export async function invokeClient<Name extends AmericasmNuiCallbackName>(
  name: Name,
  ...[payload, timeoutMs = 65_000]: AmericasmNuiArgs<Name>
): Promise<AmericasmNuiReplyData<Name>> {
  // Outside the game the page is its own parent: posting to the NUI origin would only log an
  // origin mismatch, and the call would wait for a reply that never comes.
  if (window.parent === window) {
    throw new AmericasmNuiError(
      name,
      'unavailable',
      `NUI callback '${name}' needs the page to run inside the game`
    );
  }

  const reqId = nextReqId++;

  return new Promise((resolve, reject) => {
    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== window.parent) return;
      const reply = event.data as Partial<AmericasmNuiReply> | null;
      if (typeof reply !== 'object' || reply === null) return;
      if (reply.__nuiReply !== true || reply.reqId !== reqId) return;

      cleanUp();
      const result = reply as AmericasmNuiReply<Name>;
      if (result.ok) {
        resolve(result.data);
      } else if (result.empty) {
        reject(
          new AmericasmNuiError(
            name,
            'refused',
            `NUI callback '${name}' was refused with status ${result.status}`,
            result.status
          )
        );
      } else {
        reject(
          new AmericasmNuiError(
            name,
            'failed',
            `NUI callback '${name}' failed`,
            undefined,
            result.data
          )
        );
      }
    };

    const timer = window.setTimeout(() => {
      cleanUp();
      reject(
        new AmericasmNuiError(
          name,
          'timeout',
          `NUI callback '${name}' got no reply within ${timeoutMs} ms`
        )
      );
    }, timeoutMs);

    const cleanUp = () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };

    window.addEventListener('message', onMessage);

    const message = { callback: name, reqId, payload: payload ?? {} } as AmericasmNuiCallback<Name>;
    window.parent.postMessage(message, NUI_ORIGIN);
  });
}

/** What `invokeClientSafe` resolves with: either `data` or `error` is set, never both. */
export type AmericasmNuiResult<Name extends AmericasmNuiCallbackName> =
  | { data: AmericasmNuiReplyData<Name>; error: undefined }
  | { data: undefined; error: AmericasmNuiError };

/**
 * Like `invokeClient`, but resolves with `{ data, error }` instead of rejecting when the call
 * fails, is refused, times out or runs outside the game. Other errors, such as a payload that
 * can't be cloned, still reject: they are bugs in the page, not answers from the callback.
 */
export async function invokeClientSafe<Name extends AmericasmNuiCallbackName>(
  name: Name,
  ...args: AmericasmNuiArgs<Name>
): Promise<AmericasmNuiResult<Name>> {
  try {
    const data = await invokeClient(name, ...args);
    return { data, error: undefined };
  } catch (error) {
    if (error instanceof AmericasmNuiError) return { data: undefined, error };
    throw error;
  }
}
