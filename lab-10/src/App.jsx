import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryTabs from './components/CategoryTabs.jsx';
import AddWorkoutButton from './components/AddWorkoutButton.jsx';
import Calendar from './components/Calendar.jsx';
import WorkoutList from './components/WorkoutList.jsx';
import { Activity, Summary } from './components/Activity.jsx';
import { categories, formatDate, loadWorkouts, storageKey, today } from './data.js';

export default function App() {
  const [workouts, setWorkouts] = useState(loadWorkouts);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [message, setMessage] = useState('');
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(workouts));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [workouts]);

  const counts = Object.fromEntries(categories.map(item => [
    item.id, workouts.filter(workout => workout.category === item.id).length
  ]));
  counts.all = workouts.length;

  const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU');
  const visible = workouts.filter(workout =>
    (category === 'all' || workout.category === category) &&
    (!selectedDate || workout.date === selectedDate) &&
    workout.name.toLocaleLowerCase('ru-RU').includes(normalizedQuery));
  const filtersActive = category !== 'all' || !!selectedDate || !!normalizedQuery;

  function resetFilters() {
    setCategory('all');
    setQuery('');
    setSelectedDate(null);
  }

  function addWorkout(fields) {
    const workout = { ...fields, id: crypto.randomUUID() };
    setWorkouts(previous => [workout, ...previous]);
    setQuery('');
    setCategory('all');
    setSelectedDate(null);
    setMessage('Тренировка «' + fields.name + '» добавлена.');
  }

  function toggleWorkout(id) {
    const target = workouts.find(workout => workout.id === id);
    if (!target) return;
    setWorkouts(previous => previous.map(workout =>
      workout.id === id ? { ...workout, completed: !workout.completed } : workout));
    setMessage(target.completed ? 'Тренировка возвращена в план.' : 'Тренировка отмечена завершённой.');
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">К основному содержимому</a>
      <Sidebar active={activeSection} onNavigate={setActiveSection} />
      <main className="main-content" id="main">
        <header className="page-header" id="overview">
          <div><p className="eyebrow">{formatDate(today, true)}</p><h1>Мои тренировки</h1>
            <p className="subtitle">Планируйте активность и следите за своим прогрессом.</p></div>
          <AddWorkoutButton selectedDate={selectedDate} category={category} onAdd={addWorkout} />
        </header>
        <Summary workouts={workouts} />
        <div className="dashboard-grid">
          <section className="workouts-section" id="workouts" aria-labelledby="workouts-title">
            <div className="section-heading"><h2 id="workouts-title">Тренировки</h2>
              <span className="results-count" aria-live="polite">Показано {visible.length} из {workouts.length}</span></div>
            <SearchBar query={query} category={category} onQueryChange={setQuery} onCategoryChange={setCategory} />
            <CategoryTabs active={category} counts={counts} onSelect={setCategory} />
            {selectedDate && <div className="date-filter">
              <span>Дата: {formatDate(selectedDate, true)}</span>
              <button type="button" className="text-button" onClick={() => setSelectedDate(null)}>Все даты ×</button>
            </div>}
            {message && <div className="feedback" role="status">{message}<button className="text-button" type="button" aria-label="Скрыть сообщение" onClick={() => setMessage('')}>×</button></div>}
            {storageError && <p role="status" className="storage-warning">Локальное хранилище недоступно. Изменения сохраняются до закрытия страницы.</p>}
            <WorkoutList workouts={visible} onToggle={toggleWorkout} filtersActive={filtersActive} onReset={resetFilters} />
          </section>
          <div className="dashboard-aside">
            <Calendar workouts={workouts} selectedDate={selectedDate} onSelect={setSelectedDate} />
            <Activity workouts={workouts} />
          </div>
        </div>
        <footer className="page-footer"><span>FitTrack · Практическая работа № 10</span><span>Учебный проект React</span></footer>
      </main>
    </div>
  );
}
