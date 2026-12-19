import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import viteLogo from './assets/vite.svg';
import { onClient } from './lib/americasm';
import { clientQueryOptions } from './lib/query';

const lastRoundTripOptions = clientQueryOptions('americasm-tstl-template:getLastRoundTrip');

function App() {
  const queryClient = useQueryClient();
  const lastRoundTrip = useQuery(lastRoundTripOptions);

  // The client tells the page when the round trip changes, with a message declared in
  // `src/client/types/ui-messages.d.ts`: ask for it again, so the page shows it at once.
  useEffect(
    () =>
      onClient('americasm-tstl-template:roundTripChanged', () => {
        void queryClient.invalidateQueries({ queryKey: lastRoundTripOptions.queryKey });
      }),
    [queryClient]
  );

  return (
    <section className="get-started">
      <h1>Get started</h1>
      <img src={viteLogo} className="vite" alt="Vite logo" />
      <p>
        {lastRoundTrip.isPending
          ? 'Asking the client for the last round trip…'
          : lastRoundTrip.isError
            ? lastRoundTrip.error.message
            : lastRoundTrip.data.roundTrip === undefined
              ? 'No round trip yet: run /ping in the game.'
              : `Last round trip: ${lastRoundTrip.data.roundTrip} ms`}
      </p>
      <button
        type="button"
        onClick={() => void lastRoundTrip.refetch()}
        disabled={lastRoundTrip.isFetching}
      >
        Refresh
      </button>
    </section>
  );
}

export default App;
