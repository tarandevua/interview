import { useHealth } from '../hooks/useHealth';

export function Home() {
  const { data, isError, isPending } = useHealth();

  if (isPending) {
    return (
      <main className="page">
        <p className="status" role="status">
          Loading...
        </p>
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="page">
        <p className="status" role="alert">
          Error
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <pre className="status">
        {JSON.stringify({ status: data.status }, null, 2)}
      </pre>
    </main>
  );
}
