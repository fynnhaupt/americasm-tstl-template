import { useEffect } from 'react';
import viteLogo from './assets/vite.svg';
import { invokeClientSafe } from './lib/americasm';

function App() {
  useEffect(() => {
    // Your effect logic here
    (async () => {
      const result = await invokeClientSafe('americasm-tstl-template:getLastRoundTrip');
      console.log(result);
    })();
  }, []);

  return (
    <section className="get-started">
      <h1>Get started</h1>
      <img src={viteLogo} className="vite" alt="Vite logo" />
    </section>
  );
}

export default App;
