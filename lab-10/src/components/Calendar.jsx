import { useState } from 'react';
import { asDate, dateKey, formatDate, shiftDay, today, categoryOf } from '../data.js';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function Calendar({ workouts, selectedDate, onSelect }) {
  const [month, setMonth] = useState(() => {
    const current = asDate(today);
    return new Date(current.getFullYear(), current.getMonth(), 1);
  });

  function changeMonth(offset) {
    setMonth(previous => new Date(previous.getFullYear(), previous.getMonth() + offset, 1));
  }

  const offset = (month.getDay() + 6) % 7;
  const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: Math.ceil((offset + monthEnd) / 7) * 7 },
    (_, index) => shiftDay(month, index - offset));
  const monthName = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(month);
  const day = selectedDate || today;
  const dayWorkouts = workouts.filter(workout => workout.date === day);

  return (
    <section className="panel calendar-panel" id="calendar" aria-labelledby="calendar-title">
      <h2 id="calendar-title">Календарь тренировок</h2>
      <div className="month-navigation">
        <button type="button" className="icon-button" aria-label="Предыдущий месяц" onClick={() => changeMonth(-1)}>‹</button>
        <strong className="month-name" aria-live="polite">{monthName}</strong>
        <button type="button" className="icon-button" aria-label="Следующий месяц" onClick={() => changeMonth(1)}>›</button>
      </div>
      <div className="calendar-grid">
        {weekdays.map(label => <span className="weekday" key={label}>{label}</span>)}
        {days.map(date => {
          const key = dateKey(date);
          const matches = workouts.filter(workout => workout.date === key);
          const outside = date.getMonth() !== month.getMonth();
          return (
            <button type="button" key={key} data-date={key}
              className={'calendar-day' + (outside ? ' outside' : '') + (key === today ? ' today' : '') + (key === selectedDate ? ' selected' : '')}
              aria-pressed={key === selectedDate}
              aria-label={formatDate(key, true) + ', тренировок: ' + matches.length}
              onClick={() => {
                if (outside) setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                onSelect(key === selectedDate ? null : key);
              }}>
              <span>{date.getDate()}</span>
              <span className="date-dots" aria-hidden="true">
                {matches.slice(0, 3).map(item => <i key={item.id} style={{ backgroundColor: categoryOf(item.category).color }} />)}
              </span>
            </button>
          );
        })}
      </div>
      <div className="calendar-caption">
        <span><i className="legend-dot" /> Есть тренировка</span>
        <button type="button" className="text-button" onClick={() => {
          const current = asDate(today);
          setMonth(new Date(current.getFullYear(), current.getMonth(), 1));
          onSelect(today);
        }}>Сегодня</button>
      </div>
      <div className="day-agenda">
        <div className="agenda-heading"><h3>{selectedDate ? formatDate(day) : 'Сегодня, ' + formatDate(day)}</h3>
          {selectedDate && <button className="text-button" type="button" onClick={() => onSelect(null)}>Все даты</button>}
        </div>
        {dayWorkouts.length ? (
          <ul>{dayWorkouts.map(workout => (
            <li key={workout.id}><i style={{ backgroundColor: categoryOf(workout.category).color }} />
              <span>{workout.name}<small>{workout.duration} мин · {workout.completed ? 'Завершена' : 'Запланирована'}</small></span>
            </li>
          ))}</ul>
        ) : <p className="muted small">Тренировок на этот день нет.</p>}
      </div>
    </section>
  );
}
