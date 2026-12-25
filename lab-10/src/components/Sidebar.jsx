const sections = [
  { id: 'overview', icon: '⌂', label: 'Обзор' },
  { id: 'workouts', icon: '▤', label: 'Тренировки' },
  { id: 'calendar', icon: '▦', label: 'Календарь' },
  { id: 'activity', icon: '▥', label: 'Статистика' }
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={() => onNavigate('overview')}>
        <span className="brand-icon" aria-hidden="true">F</span>
        <span><strong>FitTrack</strong><small>Планируйте. Двигайтесь.</small></span>
      </a>
      <nav className="sidebar-nav" aria-label="Разделы FitTrack">
        {sections.map(section => (
          <a key={section.id} href={'#' + section.id} aria-current={active === section.id ? 'location' : undefined}
            className={active === section.id ? 'nav-link active' : 'nav-link'}
            onClick={() => onNavigate(section.id)}>
            <span className="nav-icon" aria-hidden="true">{section.icon}</span>{section.label}
          </a>
        ))}
      </nav>
      <div className="sidebar-footer">
        <span className="profile-avatar" aria-hidden="true">НС</span>
        <div><strong>Наталья</strong><small>Личный план</small></div>
      </div>
    </aside>
  );
}
