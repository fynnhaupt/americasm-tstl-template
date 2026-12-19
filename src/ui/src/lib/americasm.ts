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

/** How `invokeClient` waits for the reply. */
export interface AmericasmNuiCallOptions {
  /** How long to wait for the reply before rejecting with reason `timeout`. Default 65 seconds. */
  timeoutMs?: number;
  /**
   * Stops waiting for the reply when aborted: the call rejects with `signal.reason`, as `fetch`
   * does. The handler in the client script still runs; its reply is ignored.
   */
  signal?: AbortSignal;
}

/**
 * The arguments after the callback name: `payload`, then `options`. `payload` is optional when
 * `{}` fits it, as for a callback that declares none, the same rule as `AmericasmNuiCallback`.
 */
export type AmericasmNuiArgs<Name extends AmericasmNuiCallbackName> =
  Record<string, never> extends AmericasmNuiPayload<Name>
    ? [payload?: AmericasmNuiPayload<Name>, options?: AmericasmNuiCallOptions]
    : [payload: AmericasmNuiPayload<Name>, options?: AmericasmNuiCallOptions];

/**
 * Calls the handler that a client script registered with `RegisterNUICallback` and resolves with
 * what it passed to `cb`. Rejects with an `AmericasmNuiError` when the call fails, is refused or
 * gets no reply within `options.timeoutMs` (65 seconds by default): AmericasM waits up to 60
 * seconds for `cb`, and a message over 64 KiB gets no reply at all. Outside the game it rejects at
 * once with reason `unavailable`. When `options.signal` aborts, it rejects with `signal.reason`.
 */
export async function invokeClient<Name extends AmericasmNuiCallbackName>(
  name: Name,
  ...[payload, { timeoutMs = 65_000, signal } = {}]: AmericasmNuiArgs<Name>
): Promise<AmericasmNuiReplyData<Name>> {
  signal?.throwIfAborted();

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

    const onAbort = () => {
      cleanUp();
      reject(signal?.reason);
    };

    const cleanUp = () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      signal?.removeEventListener('abort', onAbort);
    };

    window.addEventListener('message', onMessage);
    signal?.addEventListener('abort', onAbort, { once: true });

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
 * fails, is refused, times out or runs outside the game. Other errors still reject: an aborted
 * `signal` rejects with its reason, and a payload that can't be cloned is a bug in the page, not
 * an answer from the callback.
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

/** A message type that client scripts send, as declared in `AmericasmNuiMessages`. */
export type AmericasmNuiMessageType = keyof AmericasmNuiMessages & string;

/**
 * Calls `handler` with the `data` of each message of `type` that a client script sends with
 * `SendNUIMessage`. Messages from elsewhere and replies to NUI callbacks are skipped. Returns a
 * function that stops listening, so it fits a `useEffect` as is.
 */
export function onClient<Type extends AmericasmNuiMessageType>(
  type: Type,
  handler: (data: AmericasmNuiMessages[Type]) => void
): () => void {
  const onMessage = (event: MessageEvent<unknown>) => {
    if (event.source !== window.parent) return;
    const message = event.data as { type?: unknown; data?: unknown; __nuiReply?: unknown } | null;
    if (typeof message !== 'object' || message === null) return;
    if (message.__nuiReply === true || message.type !== type) return;

    handler(message.data as AmericasmNuiMessages[Type]);
  };

  window.addEventListener('message', onMessage);
  return () => window.removeEventListener('message', onMessage);
}
