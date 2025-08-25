const fs = require("fs");

const FILE = "./todo.json";

function loadTodos() {
  if (!fs.existsSync(FILE)) return [];
  let data = fs.readFileSync(FILE, { encoding: "utf-8" }).trim();
  if (!data) return [];
  return JSON.parse(data);
}

function saveTodos(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

let [, , command, ...args] = process.argv;

if (command === "add") {
  let title = args[0];
  if (!title) {
    console.log("Please provide a task title");
    process.exit(1);
  }
  let todos = loadTodos();
  let id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  todos.push({ id, title });
  saveTodos(todos);
  console.log(`Added: [${id}] ${title}`);
}

else if (command === "list") {
  let todos = loadTodos();
  if (!todos.length) {
    console.log("No tasks found.");
  } else {
    todos.forEach(todo => console.log(`[${todo.id}] ${todo.title}`));
  }
}

else if (command === "edit") {
  let id = Number(args[0]);
  let newTitle = args[1];
  let todos = loadTodos();
  let todo = todos.find(t => t.id === id);
  if (!todo) {
    console.log(`Todo with id ${id} not found`);
    process.exit(1);
  }
  todo.title = newTitle;
  saveTodos(todos);
  console.log(`Edited [${id}] to "${newTitle}"`);
}

else if (command === "delete") {
  let id = Number(args[0]);
  let todos = loadTodos();
  let index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    console.log(`Todo with id ${id} not found`);
    process.exit(1);
  }
  todos.splice(index, 1);
  saveTodos(todos);
  console.log(`Deleted task ${id}`);
}

else {
  console.log("Err");
}
