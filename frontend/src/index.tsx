import { For, Show, createResource } from "solid-js";
import { render } from "solid-js/web";
import "./index.css";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch("/api/todos");

  if (!response.ok) {
    throw new Error(`TODOの取得に失敗しました（${response.status}）`);
  }

  return response.json();
}

function App() {
  const [todos] = createResource(fetchTodos);

  return (
    <main class="page">
      <section class="todo-panel" aria-labelledby="todo-heading">
        <header class="todo-header">
          <div>
            <p class="eyebrow">MY TASKS</p>
            <h1 id="todo-heading">TODO</h1>
          </div>
          <Show when={!todos.loading && !todos.error}>
            <span class="count">{todos()?.length ?? 0}件</span>
          </Show>
        </header>

        <Show when={!todos.loading} fallback={<p class="status">読み込み中...</p>}>
          <Show
            when={!todos.error}
            fallback={<p class="status status-error">{todos.error?.message}</p>}
          >
            <Show
              when={todos()?.length}
              fallback={
                <div class="empty-state">
                  <span class="empty-icon" aria-hidden="true">
                    ✓
                  </span>
                  <p>TODOはまだありません</p>
                </div>
              }
            >
              <ul class="todo-list">
                <For each={todos()}>
                  {(todo) => (
                    <li classList={{ "todo-item": true, completed: todo.completed }}>
                      <span class="todo-mark" aria-hidden="true">
                        <Show when={todo.completed}>✓</Show>
                      </span>
                      <span class="todo-title">{todo.title}</span>
                      <span class="todo-status">{todo.completed ? "完了" : "未完了"}</span>
                    </li>
                  )}
                </For>
              </ul>
            </Show>
          </Show>
        </Show>
      </section>
    </main>
  );
}

render(() => <App />, document.getElementById("root")!);
