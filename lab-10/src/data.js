export const categories = [
  { id: 'strength', label: 'Силовые', color: '#6655d6', image: 'strength.jpg' },
  { id: 'cardio', label: 'Кардио', color: '#cf4d64', image: 'cardio.jpg' },
  { id: 'stretch', label: 'Растяжка', color: '#197b9e', image: 'stretch.jpg' },
  { id: 'yoga', label: 'Йога', color: '#8b54a2', image: 'yoga.jpg' },
  { id: 'functional', label: 'Функциональные', color: '#a35f20', image: 'functional.jpg' }
];

export function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

export function asDate(key) {
  return new Date(key + 'T12:00:00');
}

export function shiftDay(date, offset) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + offset);
  return copy;
}

export function formatDate(key, withYear = false) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric', month: 'long', ...(withYear ? { year: 'numeric' } : {})
  }).format(asDate(key));
}

export function categoryOf(id) {
  return categories.find(item => item.id === id);
}

export const today = dateKey(new Date());
const dateAt = offset => dateKey(shiftDay(asDate(today), offset));

export const starterWorkouts = [
  { id: 'w1', name: 'Силовая тренировка', category: 'strength', date: dateAt(0), duration: 45, calories: 320, completed: true },
  { id: 'w2', name: 'Утренняя пробежка', category: 'cardio', date: dateAt(-1), duration: 30, calories: 280, completed: true },
  { id: 'w3', name: 'Растяжка всего тела', category: 'stretch', date: dateAt(-2), duration: 20, calories: 120, completed: true },
  { id: 'w4', name: 'Йога для начинающих', category: 'yoga', date: dateAt(0), duration: 40, calories: 200, completed: false },
  { id: 'w5', name: 'Функциональный круг', category: 'functional', date: dateAt(-3), duration: 35, calories: 290, completed: true },
  { id: 'w6', name: 'Велотренировка', category: 'cardio', date: dateAt(-4), duration: 40, calories: 310, completed: true, image: 'cycling.jpg' },
  { id: 'w7', name: 'Тренировка с гантелями', category: 'strength', date: dateAt(-6), duration: 50, calories: 360, completed: true },
  { id: 'w8', name: 'Интервальный бег', category: 'cardio', date: dateAt(2), duration: 35, calories: 300, completed: false },
  { id: 'w9', name: 'Вечерняя йога', category: 'yoga', date: dateAt(4), duration: 30, calories: 140, completed: false },
  { id: 'w10', name: 'Тренировка на выносливость', category: 'functional', date: dateAt(7), duration: 45, calories: 330, completed: false }
];

export function isWorkout(item) {
  return item && typeof item.id === 'string' &&
    typeof item.name === 'string' && item.name.trim() &&
    !!categoryOf(item.category) && typeof item.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.date) && !Number.isNaN(asDate(item.date).getTime()) && dateKey(asDate(item.date)) === item.date &&
    Number.isInteger(item.duration) && item.duration >= 1 && item.duration <= 480 &&
    Number.isInteger(item.calories) && item.calories >= 0 && item.calories <= 5000 &&
    typeof item.completed === 'boolean' &&
    (item.image === undefined || item.image === 'cycling.jpg');
}

export const storageKey = 'fittrack-lab10-workouts-v1';

export function loadWorkouts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.every(isWorkout) &&
      new Set(saved.map(item => item.id)).size === saved.length) return saved;
  } catch {
    // When storage is unavailable or malformed, use the demonstrations.
  }
  return starterWorkouts;
}

export function displayDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours ? hours + ' ч' + (rest ? ' ' + rest + ' мин' : '') : rest + ' мин';
}
