const viewButtons = [...document.querySelectorAll('.view-controls button')];
const viewStatus = document.getElementById('view-status');
const mobileQuery = window.matchMedia('(max-width: 767px)');
let mode = 'auto';
let lastWidth = window.innerWidth;

function applyView() {
  const view = mode === 'auto' ? (mobileQuery.matches ? 'mobile' : 'desktop') : mode;
  document.body.dataset.view = view;

  viewButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  });

  const viewName = view === 'mobile' ? 'Mobile' : 'Desktop';
  viewStatus.textContent = viewName + (mode === 'auto' ? ' · авто' : ' · вручную');
}

viewButtons.forEach(button => {
  button.addEventListener('click', () => {
    mode = button.dataset.mode;
    applyView();
  });
});

window.addEventListener('resize', () => {
  if (lastWidth !== window.innerWidth) {
    lastWidth = window.innerWidth;
    mode = 'auto';
    applyView();
  }
});

applyView();
