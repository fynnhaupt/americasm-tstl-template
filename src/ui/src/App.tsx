import { useEffect, useState } from 'react';
import viteLogo from './assets/vite.svg';
import { invokeClientSafe } from './lib/americasm';

type LastRoundTrip =
  | { status: 'pending' }
  | { status: 'error'; message: string }
  | { status: 'done'; roundTrip: number | undefined };

function App() {
  const [lastRoundTrip, setLastRoundTrip] = useState<LastRoundTrip>({ status: 'pending' });
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    // Stop waiting for the reply when the effect re-runs or the page unmounts.
    const controller = new AbortController();

    invokeClientSafe('americasm-tstl-template:getLastRoundTrip', {}, { signal: controller.signal })
      .then(({ data, error }) => {
        setLastRoundTrip(
          error
            ? { status: 'error', message: error.message }
            : { status: 'done', roundTrip: data.roundTrip }
        );
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        throw error;
      });

    return () => controller.abort();
  }, [refreshCount]);

  const refresh = () => {
    setLastRoundTrip({ status: 'pending' });
    setRefreshCount((count) => count + 1);
  };

  return (
    <section className="get-started">
      <h1>Get started</h1>
      <img src={viteLogo} className="vite" alt="Vite logo" />
      <p>
        {lastRoundTrip.status === 'pending'
          ? 'Asking the client for the last round trip…'
          : lastRoundTrip.status === 'error'
            ? lastRoundTrip.message
            : lastRoundTrip.roundTrip === undefined
              ? 'No round trip yet: run /ping in the game.'
              : `Last round trip: ${lastRoundTrip.roundTrip} ms`}
      </p>
      <button type="button" onClick={refresh} disabled={lastRoundTrip.status === 'pending'}>
        Refresh
      </button>
    </section>
  );
}

export default App;
