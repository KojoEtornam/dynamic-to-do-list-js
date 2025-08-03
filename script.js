document.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  document.getElementById('add-task-btn').addEventListener('click', handleAddTask);
});

// Load tasks from localStorage and display them
function loadTasks() {
  const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  storedTasks.forEach(taskText => addTask(taskText, false));
}

// Add a new task and optionally save it to localStorage
function addTask(taskText, save = true) {
  const li = document.createElement('li');
  li.textContent = taskText;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.className = 'remove-btn';
  removeBtn.onclick = () => {
    li.remove();
    removeTaskFromStorage(taskText);
  };

  li.appendChild(removeBtn);
  document.getElementById('task-list').appendChild(li);

  if (save) {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    storedTasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(storedTasks));
  }
}

// Handle add task button click
function handleAddTask() {
  const input = document.getElementById('task-input');
  const taskText = input.value.trim();
  if (taskText !== '') {
    addTask(taskText);
    input.value = '';
  }
}

// Remove a task from localStorage
function removeTaskFromStorage(taskText) {
  let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  storedTasks = storedTasks.filter(task => task !== taskText);
  localStorage.setItem('tasks', JSON.stringify(storedTasks));
}
