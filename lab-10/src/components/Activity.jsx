import { useState } from 'react';
import { asDate, dateKey, displayDuration, shiftDay, today } from '../data.js';

function Metric({ label, value, note, icon, tone }) {
  return (
    <div className="metric-card">
      <span className={'metric-icon ' + tone} aria-hidden="true">{icon}</span>
      <div><p>{label}</p><strong>{value}</strong><small>{note}</small></div>
    </div>
  );
}

export function Summary({ workouts }) {
  const completed = workouts.filter(workout => workout.completed);
  const calories = completed.reduce((sum, item) => sum + item.calories, 0);
  const duration = completed.reduce((sum, item) => sum + item.duration, 0);
  const percent = workouts.length ? Math.round(completed.length / workouts.length * 100) : 0;
  return (
    <section className="metrics" aria-label="Сводка тренировок">
      <Metric label="Тренировки" value={workouts.length} note={completed.length + ' завершено'} icon="▤" tone="violet" />
      <Metric label="Сожжено калорий" value={calories.toLocaleString('ru-RU')} note="ккал за все время" icon="◇" tone="rose" />
      <Metric label="Общее время" value={displayDuration(duration)} note="завершённые тренировки" icon="◷" tone="blue" />
      <Metric label="Выполнение плана" value={percent + '%'} note={completed.length + ' из ' + workouts.length + ' тренировок'} icon="↗" tone="amber" />
    </section>
  );
}

export function Activity({ workouts }) {
  const [period, setPeriod] = useState('week');
  const completed = workouts.filter(workout => workout.completed);
  const now = asDate(today);
  const buckets = period === 'week' ?
    Array.from({ length: 7 }, (_, index) => {
      const date = shiftDay(now, index - 6);
      const key = dateKey(date);
      return { key, label: new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(date), matches: completed.filter(w => w.date === key) };
    }) :
    Array.from({ length: 4 }, (_, index) => {
      const end = shiftDay(now, (index - 3) * 7);
      const start = shiftDay(end, -6);
      const first = dateKey(start), last = dateKey(end);
      return { key: first, label: start.getDate() + '–' + end.getDate(), matches: completed.filter(w => w.date >= first && w.date <= last) };
    });
  const values = buckets.map(bucket => bucket.matches.reduce((sum, item) => sum + item.calories, 0));
  const max = Math.max(100, ...values);
  const total = values.reduce((sum, value) => sum + value, 0);
  return (
    <section className="panel activity-panel" id="activity" aria-labelledby="activity-title">
      <div className="activity-heading"><h2 id="activity-title">Активность</h2><span className="muted small">ккал</span></div>
      <div className="period-tabs" role="group" aria-label="Период статистики">
        {[['week', 'Неделя'], ['month', '4 недели']].map(([value, label]) =>
          <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)}
            className={period === value ? 'active' : ''}>{label}</button>)}
      </div>
      <div className="bar-chart" aria-label="Завершённые тренировки по периодам">
        {buckets.map((bucket, index) => (
          <div className="bar-column" key={bucket.key} title={bucket.label + ': ' + values[index] + ' ккал'}>
            <div className="bar-track"><span className="bar-fill" style={{ height: values[index] / max * 100 + '%' }} aria-hidden="true" /></div>
            <span className="bar-label">{bucket.label}</span>
            <span className="bar-value">{values[index]}</span>
          </div>
        ))}
      </div>
      <div className="activity-total"><span>За период</span><strong>{total.toLocaleString('ru-RU')} ккал</strong></div>
    </section>
  );
}
