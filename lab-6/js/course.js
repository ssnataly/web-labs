const modules = Array.from(document.querySelectorAll('input[data-module]'));
const progress = document.getElementById('course-progress');
const progressValue = document.getElementById('progress-value');
const enrollButton = document.getElementById('enroll-button');
const enrollmentResult = document.getElementById('enrollment-result');

function updateProgress() {
  const completed = modules.filter(module => module.checked).length;
  const percent = Math.round(completed / modules.length * 100);

  progress.style.setProperty('--progress', percent + '%');
  progress.dataset.active = String(completed > 0);
  progress.setAttribute('aria-valuenow', String(percent));
  progressValue.textContent = completed + ' из ' + modules.length + ' · ' + percent + '%';

  modules.forEach(module => {
    module.closest('.module').dataset.completed = String(module.checked);
  });
}

modules.forEach(module => module.addEventListener('change', updateProgress));
updateProgress();

enrollButton.addEventListener('click', () => {
  enrollmentResult.textContent = 'Демо-запись выполнена. Данные не отправляются.';
  enrollButton.disabled = true;
  enrollButton.textContent = 'Демо-запись выполнена';
});
