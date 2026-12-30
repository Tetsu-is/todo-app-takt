import { createResource } from "solid-js";
import { render } from "solid-js/web";

function App() {
  const [health] = createResource(async () => {
    const response = await fetch("/api/health");
    return response.json();
  });

  return (
    <main>
      <h1>TODO</h1>
      <pre>{JSON.stringify(health() ?? "loading...")}</pre>
    </main>
  );
}

render(() => <App />, document.getElementById("root")!);
