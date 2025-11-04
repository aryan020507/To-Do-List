// Select DOM elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');
const list = document.getElementById('todo-list');

// Load todos from localStorage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a single todo element
function createTodoNode(todo, index) {
  const li = document.createElement('li');
  if (todo.completed) li.classList.add('completed');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener('change', () => {
    todo.completed = checkbox.checked;
    saveTodos();
    render();
  });

  const textSpan = document.createElement('span');
  textSpan.textContent = todo.text;

  // Double-click to edit
  textSpan.addEventListener('dblclick', () => {
    const newText = prompt('Edit task:', todo.text);
    if (newText !== null && newText.trim() !== '') {
      todo.text = newText.trim();
      saveTodos();
      render();
    }
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = '✕';
  delBtn.addEventListener('click', () => {
    todos.splice(index, 1);
    saveTodos();
    render();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  return li;
}

// Render the full list
function render() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

// Add new todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, completed: false });
  input.value = '';
  saveTodos();
  render();
}

// Clear all todos
function clearTodos() {
  if (confirm('Are you sure you want to clear all tasks?')) {
    todos.length = 0;
    saveTodos();
    render();
  }
}

// Event Listeners
addBtn.addEventListener('click', addTodo);
clearBtn.addEventListener('click', clearTodos);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});

render();
