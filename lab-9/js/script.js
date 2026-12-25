"use strict";

const products = [
  {
    id: 'vector-air', name: 'Vector Air 14', category: 'Ноутбуки', price: 79990,
    image: 'images/vector-air.jpg', summary: '14″ · 16 ГБ RAM · SSD 512 ГБ',
    description: 'Лёгкий ноутбук для учёбы, офисной работы и повседневных задач.',
    specs: [['Экран', '14″, 1920 × 1200, IPS'], ['Процессор', 'Intel Core i5'], ['Оперативная память', '16 ГБ'], ['Накопитель', 'SSD 512 ГБ'], ['Масса', '1,35 кг']]
  },
  {
    id: 'vector-pro', name: 'Vector Pro 16', category: 'Ноутбуки', price: 119990,
    image: 'images/vector-pro.jpg', summary: '16″ · 32 ГБ RAM · SSD 1 ТБ',
    description: 'Производительный ноутбук для разработки, дизайна и многозадачной работы.',
    specs: [['Экран', '16″, 2560 × 1600, IPS'], ['Процессор', 'AMD Ryzen 7'], ['Оперативная память', '32 ГБ'], ['Накопитель', 'SSD 1 ТБ'], ['Масса', '2,0 кг']]
  },
  {
    id: 'vista-q27', name: 'Vista Q27', category: 'Мониторы', price: 24990,
    image: 'images/vista-q27.jpg', summary: '27″ · QHD · IPS · 100 Гц',
    description: 'Универсальный монитор с чётким изображением для работы с текстом и графикой.',
    specs: [['Диагональ', '27″'], ['Разрешение', '2560 × 1440'], ['Матрица', 'IPS'], ['Частота', '100 Гц'], ['Подключение', 'HDMI, DisplayPort']]
  },
  {
    id: 'vista-wide', name: 'Vista Wide 34', category: 'Мониторы', price: 42990,
    image: 'images/vista-wide.jpg', summary: '34″ · UWQHD · VA · 144 Гц',
    description: 'Изогнутый сверхширокий монитор для многозадачности и игр.',
    specs: [['Диагональ', '34″'], ['Разрешение', '3440 × 1440'], ['Матрица', 'VA'], ['Частота', '144 Гц'], ['Подключение', 'HDMI, DisplayPort']]
  },
  {
    id: 'orbit-s', name: 'Orbit S', category: 'Системные блоки', price: 69990,
    image: 'images/orbit-s.jpg', summary: 'Core i5 · 16 ГБ · SSD 512 ГБ',
    description: 'Компактный системный блок для домашнего рабочего места и учёбы.',
    specs: [['Процессор', 'Intel Core i5'], ['Оперативная память', '16 ГБ'], ['Накопитель', 'SSD 512 ГБ'], ['Графика', 'Встроенная'], ['Корпус', 'Mini Tower']]
  },
  {
    id: 'orbit-x', name: 'Orbit X', category: 'Системные блоки', price: 129990,
    image: 'images/orbit-x.jpg', summary: 'Ryzen 7 · 32 ГБ · RTX 4060',
    description: 'Системный блок для ресурсоёмких задач и современных игр.',
    specs: [['Процессор', 'AMD Ryzen 7'], ['Оперативная память', '32 ГБ'], ['Накопитель', 'SSD 1 ТБ'], ['Видеокарта', 'GeForce RTX 4060'], ['Корпус', 'Mid Tower']]
  },
  {
    id: 'keyline', name: 'Keyline 84', category: 'Периферия', price: 6490,
    image: 'images/keyline.jpg', summary: 'Механическая · 84 клавиши · USB-C',
    description: 'Компактная механическая клавиатура для комфортной печати.',
    specs: [['Тип', 'Механическая'], ['Количество клавиш', '84'], ['Подключение', 'USB-C'], ['Переключатели', 'Линейные'], ['Подсветка', 'Белая']]
  },
  {
    id: 'point', name: 'Point M2', category: 'Периферия', price: 2990,
    image: 'images/point.jpg', summary: 'Беспроводная · 1600 DPI · 5 кнопок',
    description: 'Эргономичная беспроводная мышь для ноутбука и настольного компьютера.',
    specs: [['Тип', 'Оптическая'], ['Разрешение сенсора', '1600 DPI'], ['Подключение', 'Bluetooth / 2,4 ГГц'], ['Количество кнопок', '5'], ['Питание', 'Аккумулятор']]
  }
];

const state = {
  category: 'all',
  sort: 'default',
  query: '',
  selectedIds: [],
  activeProductId: null
};

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

const elements = {
  search: document.querySelector('#product-search'),
  category: document.querySelector('#category-filter'),
  sort: document.querySelector('#price-sort'),
  grid: document.querySelector('#product-grid'),
  resultsCount: document.querySelector('#results-count'),
  emptyResults: document.querySelector('#empty-results'),
  selectedList: document.querySelector('#selected-list'),
  emptySelection: document.querySelector('#empty-selection'),
  selectionTotal: document.querySelector('#selection-total'),
  selectionStatus: document.querySelector('#selection-status'),
  productTemplate: document.querySelector('#product-template'),
  selectedTemplate: document.querySelector('#selection-template'),
  modal: document.querySelector('#product-modal'),
  detailTitle: document.querySelector('#detail-title'),
  detailImage: document.querySelector('#detail-image'),
  detailCategory: document.querySelector('#detail-category'),
  detailPrice: document.querySelector('#detail-price'),
  detailDescription: document.querySelector('#detail-description'),
  detailSpecs: document.querySelector('#detail-specs'),
  detailStatus: document.querySelector('#detail-status'),
  detailAdd: document.querySelector('#detail-add')
};

const detailModal = new bootstrap.Modal(elements.modal);
let lastDetailTrigger = null;

function findProduct(id) {
  return products.find(product => product.id === id);
}

function isSelected(id) {
  return state.selectedIds.includes(id);
}

function getVisibleProducts() {
  const query = state.query.trim().toLocaleLowerCase('ru');
  const filtered = products.filter(product => {
    const matchesCategory = state.category === 'all' || product.category === state.category;
    const searchText = [product.name, product.category, product.summary, ...product.specs.flat()].join(' ').toLocaleLowerCase('ru');
    return matchesCategory && searchText.includes(query);
  });

  if (state.sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  }

  return filtered;
}

function renderCategories() {
  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = 'Все категории';
  const categories = [...new Set(products.map(product => product.category))];
  const options = categories.map(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    return option;
  });
  elements.category.replaceChildren(allOption, ...options);
}

function setAddButton(button, productId) {
  const selected = isSelected(productId);
  button.disabled = selected || !productId;
  button.textContent = selected ? 'В подборке' : 'В подборку';
}

function renderCatalog() {
  const visible = getVisibleProducts();
  const fragment = document.createDocumentFragment();

  for (const product of visible) {
    const node = elements.productTemplate.content.cloneNode(true);
    const card = node.querySelector('.product-card');
    card.dataset.productId = product.id;
    card.classList.toggle('is-selected', isSelected(product.id));
    const image = node.querySelector('.product-image');
    image.src = product.image;
    image.alt = product.name;
    node.querySelector('.product-category').textContent = product.category;
    node.querySelector('.product-name').textContent = product.name;
    node.querySelector('.product-summary').textContent = product.summary;
    node.querySelector('.product-price').textContent = currency.format(product.price);
    node.querySelector('.selected-marker').hidden = !isSelected(product.id);
    node.querySelectorAll('button[data-action]').forEach(button => {
      button.dataset.productId = product.id;
    });
    setAddButton(node.querySelector('[data-action="add"]'), product.id);
    fragment.append(node);
  }

  elements.grid.replaceChildren(fragment);
  elements.resultsCount.textContent = 'Найдено: ' + visible.length + ' из ' + products.length;
  elements.emptyResults.hidden = visible.length > 0;
}

function syncCatalogSelection() {
  elements.grid.querySelectorAll('.product-card').forEach(card => {
    const id = card.dataset.productId;
    const selected = isSelected(id);
    card.classList.toggle('is-selected', selected);
    card.querySelector('.selected-marker').hidden = !selected;
    setAddButton(card.querySelector('[data-action="add"]'), id);
  });

  if (state.activeProductId) {
    setAddButton(elements.detailAdd, state.activeProductId);
    elements.detailStatus.textContent = isSelected(state.activeProductId) ? 'Товар добавлен в подборку' : '';
  }
}

function renderSelection() {
  const selected = state.selectedIds.map(findProduct).filter(Boolean);
  const fragment = document.createDocumentFragment();

  for (const product of selected) {
    const node = elements.selectedTemplate.content.cloneNode(true);
    const item = node.querySelector('.selection-item');
    item.dataset.productId = product.id;
    node.querySelector('.selection-image').src = product.image;
    node.querySelector('.selection-item-name').textContent = product.name;
    node.querySelector('.selection-item-price').textContent = currency.format(product.price);

    const removeButton = node.querySelector('[data-action="remove"]');
    removeButton.dataset.productId = product.id;
    removeButton.setAttribute('aria-label', 'Удалить ' + product.name);
    fragment.append(node);
  }

  elements.selectedList.replaceChildren(fragment);
  elements.emptySelection.hidden = selected.length !== 0;
  document.querySelectorAll('[data-selection-count]').forEach(count => {
    count.textContent = selected.length;
  });
  const total = selected.reduce((sum, product) => sum + product.price, 0);
  elements.selectionTotal.textContent = currency.format(total);
}

function announce(message, type = 'success') {
  elements.selectionStatus.textContent = message;
  elements.selectionStatus.classList.toggle('is-success', type === 'success');
  elements.selectionStatus.classList.toggle('is-error', type === 'error');
}

function addProduct(id) {
  const product = findProduct(id);
  if (!product) {
    announce('Товар не найден.', 'error');
    return false;
  }
  if (isSelected(id)) {
    announce('Этот товар уже есть в подборке.', 'error');
    return false;
  }

  state.selectedIds.push(id);
  renderSelection();
  syncCatalogSelection();
  announce('Добавлен: ' + product.name + '.');
  return true;
}

function removeProduct(id) {
  const product = findProduct(id);
  if (!product || !isSelected(id)) {
    announce('Товар отсутствует в подборке.', 'error');
    return;
  }

  state.selectedIds = state.selectedIds.filter(selectedId => selectedId !== id);
  renderSelection();
  syncCatalogSelection();
  announce('Удалён: ' + product.name + '.');
}

function showDetails(id, trigger) {
  const product = findProduct(id);
  if (!product) {
    announce('Товар не найден.', 'error');
    return;
  }

  state.activeProductId = id;
  lastDetailTrigger = trigger;
  elements.detailTitle.textContent = product.name;
  elements.detailImage.src = product.image;
  elements.detailImage.alt = product.name;
  elements.detailCategory.textContent = product.category;
  elements.detailPrice.textContent = currency.format(product.price);
  elements.detailDescription.textContent = product.description;
  elements.detailAdd.dataset.productId = id;
  elements.detailStatus.textContent = isSelected(id) ? 'Товар добавлен в подборку' : '';
  setAddButton(elements.detailAdd, id);

  const fragment = document.createDocumentFragment();
  for (const [label, value] of product.specs) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    fragment.append(row);
  }
  elements.detailSpecs.replaceChildren(fragment);
  detailModal.show(trigger);
}

function resetFilters() {
  state.category = 'all';
  state.sort = 'default';
  state.query = '';
  elements.category.value = state.category;
  elements.sort.value = state.sort;
  elements.search.value = state.query;
  renderCatalog();
}

elements.category.addEventListener('change', () => {
  state.category = elements.category.value;
  renderCatalog();
});

elements.sort.addEventListener('change', () => {
  state.sort = elements.sort.value;
  renderCatalog();
});

elements.search.addEventListener('input', () => {
  state.query = elements.search.value;
  renderCatalog();
});

document.querySelector('#reset-filters').addEventListener('click', resetFilters);
document.querySelector('#empty-reset').addEventListener('click', () => {
  resetFilters();
  elements.search.focus();
});

elements.grid.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  if (button.dataset.action === 'details') {
    showDetails(button.dataset.productId, button);
  } else if (button.dataset.action === 'add' && addProduct(button.dataset.productId)) {
    button.closest('.product-card').querySelector('[data-action="details"]').focus({ preventScroll: true });
  }
});

elements.selectedList.addEventListener('click', event => {
  const button = event.target.closest('button[data-action="remove"]');
  if (!button) return;
  const items = [...elements.selectedList.querySelectorAll('button[data-action="remove"]')];
  const index = items.indexOf(button);
  removeProduct(button.dataset.productId);
  const remaining = elements.selectedList.querySelectorAll('button[data-action="remove"]');
  const focusTarget = remaining[Math.min(index, remaining.length - 1)] || document.querySelector('#selection-title');
  focusTarget.focus({ preventScroll: true });
});

elements.detailAdd.addEventListener('click', () => {
  if (addProduct(elements.detailAdd.dataset.productId)) {
    elements.modal.querySelector('.btn-close').focus();
  }
});

elements.modal.addEventListener('hidden.bs.modal', () => {
  if (lastDetailTrigger?.isConnected) lastDetailTrigger.focus({ preventScroll: true });
  state.activeProductId = null;
  lastDetailTrigger = null;
});

renderCategories();
renderCatalog();
renderSelection();
