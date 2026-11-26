let tasks = [];

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

taskInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    const description = taskInput.value.trim();
    if (description === '') return;

    const newTask = {
      id: Date.now() + Math.random(),
      description: description,
      completed: false
    };

    tasks.push(newTask);
    taskInput.value = '';
    renderTasks();
  }
});

function toggleTask(taskId) {
  tasks = tasks.map(function (task) {
    if (task.id === taskId) {
      return {
        ...task,
        completed: !task.completed
      };
    }
    return task;
  });

  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = '';

  const pendingTasks = tasks.filter(function (task) {
    return !task.completed;
  });

  const completedTasks = tasks.filter(function (task) {
    return task.completed;
  });

  const orderedTasks = [...pendingTasks, ...completedTasks];

  orderedTasks.forEach(function (task) {
    const li = document.createElement('li');
    li.className = task.completed ? 'task-item completed' : 'task-item';

    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', function () {
      toggleTask(task.id);
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.description;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.title = 'Delete task';
    deleteBtn.textContent = '🗑️';
    deleteBtn.addEventListener('click', function () {
      deleteTask(task.id);
    });

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

renderTasks();