import { categories } from '../data.js';

export default function SearchBar({ query, category, onQueryChange, onCategoryChange }) {
  return (
    <div className="search-bar">
      <label className="search-field">
        <span aria-hidden="true" className="search-icon">⌕</span>
        <input type="search" aria-label="Поиск тренировок" placeholder="Поиск тренировок"
          value={query} onChange={event => onQueryChange(event.target.value)} />
      </label>
      <label className="category-select">
        <span className="sr-only">Категория тренировок</span>
        <select value={category} onChange={event => onCategoryChange(event.target.value)}>
          <option value="all">Все категории</option>
          {categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </label>
    </div>
  );
}
