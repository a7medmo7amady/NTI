const { program } = require("commander");
const fs = require("fs");

const FILE = "todo.json";

function load() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
}

function save(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

function add(title) {
  const todos = load();
  const id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  todos.push({ id, title });
  save(todos);
  console.log(`Added: [${id}] ${title}`);
}

function list() {
  const todos = load();
  if (!todos.length) {
    console.log("No tasks found.");
    return;
  }
  todos.forEach(t => console.log(`[${t.id}] ${t.title}`));
}

function edit(id, title) {
  const todos = load();   
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    console.log(`Task with id ${id} not found`);
    return;
  }
  todo.title = title;
  save(todos);
  console.log(`Edited [${id}] to "${title}"`);
}

function remove(id) {
  let todos = load();  
  const lengthBefore = todos.length;
  todos = todos.filter(t => t.id !== id);
  if (todos.length === lengthBefore) {
    console.log(`Task with id ${id} not found`);
    return;
  }
  save(todos);
  console.log(`Deleted task ${id}`);
}

program
  .command("add <title>")
  .description("Add a new to-do entry")
  .action(add);

program
  .command("list")
  .description("List all entries")
  .action(list);

program
  .command("edit <id> <title>")
  .description("Edit a to-do entry")
  .action((id, title) => edit(parseInt(id), title));

program
  .command("delete <id>")
  .description("Delete a to-do entry by id")
  .action((id) => remove(parseInt(id)));

program.parse(process.argv);
