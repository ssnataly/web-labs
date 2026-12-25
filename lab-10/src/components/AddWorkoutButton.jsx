import { useEffect, useRef, useState } from 'react';
import { categories, today } from '../data.js';

function WorkoutDialog({ initialDate, initialCategory, onSave, onClose }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState({
    name: '', category: initialCategory === 'all' ? 'strength' : initialCategory,
    date: initialDate || today, duration: '', calories: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  function update(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    if (error) setError('');
  }

  function submit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const duration = Number(form.duration);
    const calories = Number(form.calories);
    if (!name || !form.date || !categories.some(item => item.id === form.category) ||
      !form.duration || !Number.isInteger(duration) || duration < 1 || duration > 480 ||
      !form.calories || !Number.isInteger(calories) || calories < 0 || calories > 5000) {
      setError('Укажите название, дату, длительность от 1 до 480 минут и калории от 0 до 5000.');
      return;
    }
    onSave({ name, category: form.category, date: form.date, duration, calories, completed: false });
    onClose();
  }

  return (
    <dialog ref={dialogRef} className="workout-dialog" aria-labelledby="dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}>
      <div className="dialog-heading">
        <div><h2 id="dialog-title">Новая тренировка</h2><p>Запланируйте следующую активность.</p></div>
        <button type="button" className="icon-button close-button" aria-label="Закрыть" onClick={onClose}>×</button>
      </div>
      <form className="workout-form" onSubmit={submit}>
        <label>Название тренировки
          <input name="name" value={form.name} onChange={update} placeholder="Например, вечерняя йога" required maxLength={80} autoFocus />
        </label>
        <label>Категория
          <select name="category" value={form.category} onChange={update}>
            {categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <label>Дата
          <input type="date" name="date" value={form.date} onChange={update} required />
        </label>
        <div className="form-grid">
          <label>Длительность, мин
            <input type="number" name="duration" value={form.duration} onChange={update} min="1" max="480" step="1" required placeholder="45" />
          </label>
          <label>Калории, ккал
            <input type="number" name="calories" value={form.calories} onChange={update} min="0" max="5000" step="1" required placeholder="250" />
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="dialog-actions">
          <button type="button" className="secondary-button" onClick={onClose}>Отмена</button>
          <button type="submit" className="primary-button">Сохранить</button>
        </div>
      </form>
    </dialog>
  );
}

export default function AddWorkoutButton({ selectedDate, category, onAdd }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }

  return (
    <>
      <button ref={trigger} className="primary-button add-button" type="button" onClick={() => setOpen(true)}>
        <span className="plus" aria-hidden="true">+</span> Добавить тренировку
      </button>
      {open && <WorkoutDialog initialDate={selectedDate} initialCategory={category} onSave={onAdd} onClose={close} />}
    </>
  );
}
