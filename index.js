window.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  const displayUserBlock = async () => {
    try {
      let data = await fetch("https://dummyjson.com/todos?limit=10&skip=80");
      data = await data.json();

      const todos = data.todos;
      app.innerHTML = "";

      todos.forEach((user) => {
        const userBlock = document.createElement("div");
        userBlock.className = "user-block";

        const title = document.createElement("h1");
        title.textContent = `${user.userId}`;

        const todo = document.createElement("p");
        todo.textContent = `${user.todo}`;

        userBlock.appendChild(title);
        userBlock.appendChild(todo);
        app.appendChild(userBlock);
      });
    } catch (error) {
      console.log("error", error);
      app.textContent = error;
    }
  };
  displayUserBlock();
});
