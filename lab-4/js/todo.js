const form = document.getElementById('newtask');
const input = document.getElementById('task-input');
const tasks = document.getElementById('tasks');
const error = document.getElementById('task-error');
const count = document.getElementById('task-count');
const emptyState = document.getElementById('empty-state');

function updateList() {
  count.textContent = 'Всего: ' + tasks.children.length;
  emptyState.hidden = tasks.children.length > 0;
}

function clearError() {
  error.textContent = '';
  input.removeAttribute('aria-invalid');
}

input.addEventListener('input', clearError);

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const description = input.value.trim();

  if (!description) {
    error.textContent = 'Введите описание задачи.';
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return;
  }

  clearError();
  const task = document.createElement('li');
  task.className = 'task';

  const text = document.createElement('span');
  text.textContent = description;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'delete';
  remove.setAttribute('aria-label', 'Удалить задачу: ' + description);
  remove.title = 'Удалить задачу';
  remove.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  remove.addEventListener('click', function () {
    task.remove();
    updateList();
    input.focus();
  });

  task.append(text, remove);
  tasks.append(task);
  input.value = '';
  updateList();
  input.focus();
});
