const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const errorMsg = document.getElementById('error-msg');
const taskList = document.getElementById('task-list');
const pendingCount = document.getElementById('pending-count');

function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.hidden = false;
}

function clearError() {
  errorMsg.textContent = '';
  errorMsg.hidden = true;
}

function updatePendingCount() {
  const pending = taskList.querySelectorAll('.task-item:not(.completed)').length;
  pendingCount.textContent = pending;
}

function createTaskItem(text) {
  const li = document.createElement('li');
  li.classList.add('task-item');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('task-checkbox');
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
    updatePendingCount();
  });

  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.classList.add('btn', 'btn-delete');
  deleteBtn.textContent = '✕';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updatePendingCount();
  });

  li.append(checkbox, span, deleteBtn);
  return li;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();

  if (text === '') {
    showError('La tarea no puede estar vacía ni contener solo espacios.');
    input.focus();
    return;
  }

  clearError();
  taskList.appendChild(createTaskItem(text));
  updatePendingCount();
  input.value = '';
  input.focus();
});
