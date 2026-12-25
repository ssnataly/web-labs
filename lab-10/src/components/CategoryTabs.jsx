import { categories } from '../data.js';

export default function CategoryTabs({ active, counts, onSelect }) {
  const tabs = [{ id: 'all', label: 'Все тренировки' }, ...categories];
  return (
    <div className="category-tabs" role="group" aria-label="Тип тренировки">
      {tabs.map(tab => (
        <button key={tab.id} type="button" className={'category-tab' + (active === tab.id ? ' selected' : '')}
          aria-pressed={active === tab.id} onClick={() => onSelect(tab.id)}>
          {tab.label} <span className="tab-count">{counts[tab.id] || 0}</span>
        </button>
      ))}
    </div>
  );
}
