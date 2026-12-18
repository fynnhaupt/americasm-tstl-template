import { QueryClient, queryOptions } from '@tanstack/react-query';
import { AmericasmNuiError, invokeClient, type AmericasmNuiArgs } from './americasm';
/**
 * The page's TanStack Query client, with defaults for NUI callbacks rather than HTTP: calls run
 * whatever `navigator.onLine` says, focus and reconnect don't refetch, and only a failed handler
 * is retried. A refused call, a timeout or a page outside the game would fail again.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      networkMode: 'always',
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: (failureCount, error) =>
        error instanceof AmericasmNuiError && error.reason === 'failed' && failureCount < 2
    },
    mutations: {
      networkMode: 'always',
      retry: false
    }
  }
});

/**
 * Query options that call a NUI callback with `invokeClient`, for `useQuery`, `prefetchQuery` and
 * the like. The key is `['nui', name, payload]`. The query's own signal replaces `options.signal`,
 * so an unmounted or cancelled query stops waiting for its reply.
 */
export function clientQueryOptions<Name extends AmericasmNuiCallbackName>(
  name: Name,
  ...[payload, options]: AmericasmNuiArgs<Name>
) {
  return queryOptions({
    queryKey: ['nui', name, payload ?? {}] as const,
    queryFn: ({ signal }) =>
      invokeClient(name, ...([payload, { ...options, signal }] as AmericasmNuiArgs<Name>))
  });
}
