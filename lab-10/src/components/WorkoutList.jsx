import { categoryOf, formatDate } from '../data.js';

function WorkoutCard({ workout, onToggle }) {
  const category = categoryOf(workout.category);
  return (
    <li className="workout-card" data-workout-id={workout.id}>
      <img className="workout-photo" alt="" src={import.meta.env.BASE_URL + 'images/' + (workout.image || category.image)} />
      <div className="workout-content">
        <h3>{workout.name}</h3>
        <div className="workout-meta">
          <span className="type-tag" style={{ '--category-color': category.color }}><i />{category.label}</span>
          <span>{workout.duration} мин</span><span>{workout.calories} ккал</span>
          <time dateTime={workout.date}>{formatDate(workout.date)}</time>
        </div>
      </div>
      <div className="workout-status">
        <span className={'status-tag' + (workout.completed ? ' completed' : ' planned')}>{workout.completed ? 'Завершена' : 'Запланирована'}</span>
        <button className="small-button" type="button" onClick={() => onToggle(workout.id)}
          aria-label={(workout.completed ? 'Вернуть в план: ' : 'Завершить: ') + workout.name}>
          {workout.completed ? 'В план' : 'Отметить'}
        </button>
      </div>
    </li>
  );
}

export default function WorkoutList({ workouts, onToggle, onReset, filtersActive }) {
  return workouts.length ? (
    <ul className="workout-list" aria-label="Тренировки">
      {workouts.map(workout => <WorkoutCard key={workout.id} workout={workout} onToggle={onToggle} />)}
    </ul>
  ) : (
    <div className="empty-workouts">
      <div className="empty-icon" aria-hidden="true">⌕</div>
      <h3>{filtersActive ? 'Ничего не найдено' : 'Пока нет тренировок'}</h3>
      <p>{filtersActive ? 'Измените запрос, категорию или дату.' : 'Добавьте свою первую тренировку.'}</p>
      {filtersActive && <button type="button" className="secondary-button" onClick={onReset}>Сбросить фильтры</button>}
    </div>
  );
}
