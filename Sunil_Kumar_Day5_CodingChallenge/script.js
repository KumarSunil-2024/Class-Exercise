const App = (function () {
  const postURL = "https://jsonplaceholder.typicode.com/posts";
  const todoURL = "https://jsonplaceholder.typicode.com/todos";

  async function fetchData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      showError(error.message);
      return [];
    }
  }

  function displayPosts(posts) {
    const container = document.getElementById("posts");
    // Use .map() to create an array of HTML strings, then .join('') them
    container.innerHTML = posts.slice(0, 6).map(post => `
      <div class="post-card">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      </div>
    `).join('');
  }

  function displayTodos(todos) {
    const container = document.getElementById("todo");
    container.innerHTML = todos.slice(0, 10).map(todo => `
      <div class="todo-item ${todo.completed ? 'todo-completed' : ''}">
        <p>${todo.title}</p>
        <span class="status-badge">
          ${todo.completed ? '✔️ Done' : '⏳ Pending'}
        </span>
      </div>
    `).join('');
  }

  function showError(message) {
    const errEl = document.getElementById("error");
    errEl.style.display = "block";
    errEl.innerText = "⚠️ Error: " + message;
  }

  async function init() {
    // This runs both fetches at the same time (faster!)
    const [posts, todos] = await Promise.all([
      fetchData(postURL),
      fetchData(todoURL)
    ]);

    displayPosts(posts);
    displayTodos(todos);
  }

  return { init };
})();

App.init();