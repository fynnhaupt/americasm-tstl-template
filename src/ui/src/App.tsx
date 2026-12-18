import { useQuery } from '@tanstack/react-query';
import viteLogo from './assets/vite.svg';
import { clientQueryOptions } from './lib/query';

function App() {
  const lastRoundTrip = useQuery(clientQueryOptions('americasm-tstl-template:getLastRoundTrip'));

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
