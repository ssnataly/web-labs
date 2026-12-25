const tracks = {
  nightline: { title: 'Ночная линия', cover: 'images/nightline.jpg', file: 'audio/nightline.wav', genre: 'Электроника' },
  daylight: { title: 'Мягкий свет', cover: 'images/daylight.jpg', file: 'audio/daylight.wav', genre: 'Lo-fi' },
  seabreeze: { title: 'Морской воздух', cover: 'images/seabreeze.jpg', file: 'audio/seabreeze.wav', genre: 'Ambient' },
  afterglow: { title: 'После заката', cover: 'images/afterglow.jpg', file: 'audio/afterglow.wav', genre: 'Synth-pop' }
};

const playlists = {
  all: { name: 'Вечерняя волна', tracks: ['nightline', 'daylight', 'seabreeze', 'afterglow'] },
  focus: { name: 'В фокусе', tracks: ['daylight', 'seabreeze'] },
  motion: { name: 'В движении', tracks: ['afterglow', 'nightline'] },
  quiet: { name: 'Тихий берег', tracks: ['seabreeze', 'daylight'] }
};

const audio = document.getElementById('audio');
const title = document.getElementById('player-title');
const cover = document.getElementById('player-cover');
const playButton = document.getElementById('toggle-play');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const seek = document.getElementById('seek');
const elapsed = document.getElementById('elapsed');
const duration = document.getElementById('duration');
const volume = document.getElementById('volume');
const status = document.getElementById('player-status');
const search = document.getElementById('catalog-search');
const queueList = document.getElementById('queue-list');
const queueName = document.getElementById('queue-name');
const albumButtons = [...document.querySelectorAll('.album-cover[data-track]')];
const playlistButtons = [...document.querySelectorAll('button[data-playlist]')];

let selectedPlaylist = 'all';
let currentTrack = 'nightline';

const playPath = 'M7 4v16l13-8z';
const pausePath = 'M7 4h4v16H7zm6 0h4v16h-4z';

function formatTime(seconds) {
  const time = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  return Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0');
}

function updateProgress() {
  const ready = Number.isFinite(audio.duration) && audio.duration > 0;
  seek.disabled = !ready;
  seek.max = ready ? audio.duration : 0;
  seek.value = ready ? audio.currentTime : 0;
  elapsed.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
}

function syncControls() {
  const playing = !audio.paused && !audio.ended;
  playIcon.toggleAttribute('hidden', playing);
  pauseIcon.toggleAttribute('hidden', !playing);
  playButton.setAttribute('aria-label', playing ? 'Приостановить' : 'Воспроизвести');

  [...albumButtons, ...queueList.querySelectorAll('button[data-track]')].forEach(button => {
    const active = button.dataset.track === currentTrack;
    const activePlaying = active && playing;
    button.setAttribute('aria-label', (activePlaying ? 'Приостановить ' : 'Воспроизвести ') + tracks[button.dataset.track].title);
    if (button.classList.contains('queue-track')) {
      button.setAttribute('aria-current', String(active));
    } else {
      button.closest('.album-card').dataset.current = String(active);
    }
    const path = button.querySelector('svg path');
    path.setAttribute('d', activePlaying ? pausePath : playPath);
  });

  playlistButtons.forEach(button => {
    if (button.classList.contains('playlist-button')) {
      button.setAttribute('aria-pressed', String(button.dataset.playlist === selectedPlaylist));
    }
  });
}

function renderQueue() {
  queueName.textContent = playlists[selectedPlaylist].name;
  queueList.replaceChildren();
  playlists[selectedPlaylist].tracks.forEach((id, index) => {
    const track = tracks[id];
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'queue-track';
    button.dataset.track = id;

    const number = document.createElement('span');
    number.className = 'queue-index';
    number.textContent = index + 1;
    const image = document.createElement('img');
    image.src = track.cover;
    image.alt = '';
    const name = document.createElement('span');
    name.className = 'queue-title';
    name.textContent = track.title;
    const genre = document.createElement('small');
    genre.textContent = track.genre;
    name.append(genre);
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('width', '18');
    icon.setAttribute('height', '18');
    icon.setAttribute('fill', 'currentColor');
    icon.setAttribute('aria-hidden', 'true');
    const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shape.setAttribute('d', playPath);
    icon.append(shape);
    button.append(number, image, name, icon);
    item.append(button);
    queueList.append(item);
  });
  syncControls();
}

function loadTrack(id) {
  currentTrack = id;
  const track = tracks[id];
  audio.src = track.file;
  title.textContent = track.title;
  cover.src = track.cover;
  cover.alt = 'Обложка: ' + track.title;
  status.classList.add('visually-hidden');
  status.textContent = 'Выбран трек: ' + track.title;
  seek.disabled = true;
  seek.max = 0;
  seek.value = 0;
  elapsed.textContent = '0:00';
  duration.textContent = '0:00';
  syncControls();
}

function playCurrent() {
  const attemptedTrack = currentTrack;
  audio.play().catch(error => {
    if (error.name === 'AbortError' || attemptedTrack !== currentTrack) return;
    status.classList.remove('visually-hidden');
    status.textContent = 'Не удалось воспроизвести трек. Проверьте загрузку аудиофайла.';
    syncControls();
  });
}

function toggleCurrent() {
  if (audio.paused || audio.ended) {
    playCurrent();
  } else {
    audio.pause();
  }
}

function selectTrack(id) {
  if (!playlists[selectedPlaylist].tracks.includes(id)) {
    selectedPlaylist = 'all';
    renderQueue();
  }
  if (id === currentTrack) {
    toggleCurrent();
  } else {
    loadTrack(id);
    playCurrent();
  }
}

function selectPlaylist(id) {
  selectedPlaylist = id;
  renderQueue();
  loadTrack(playlists[id].tracks[0]);
  playCurrent();
}

function changeTrack(direction, autoplay = !audio.paused) {
  const queue = playlists[selectedPlaylist].tracks;
  const index = queue.indexOf(currentTrack);
  const next = (index + direction + queue.length) % queue.length;
  loadTrack(queue[next]);
  if (autoplay) {
    playCurrent();
  }
}

albumButtons.forEach(button => button.addEventListener('click', () => selectTrack(button.dataset.track)));
playlistButtons.forEach(button => button.addEventListener('click', () => selectPlaylist(button.dataset.playlist)));
queueList.addEventListener('click', event => {
  const button = event.target.closest('button[data-track]');
  if (button) selectTrack(button.dataset.track);
});
playButton.addEventListener('click', toggleCurrent);
document.getElementById('previous-track').addEventListener('click', () => changeTrack(-1));
document.getElementById('next-track').addEventListener('click', () => changeTrack(1));

seek.addEventListener('input', () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = Number(seek.value);
});
volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
['loadedmetadata', 'durationchange', 'timeupdate', 'seeked'].forEach(event => audio.addEventListener(event, updateProgress));
['play', 'pause'].forEach(event => audio.addEventListener(event, syncControls));
audio.addEventListener('ended', () => changeTrack(1, true));
audio.addEventListener('error', () => {
  status.classList.remove('visually-hidden');
  status.textContent = 'Аудиофайл выбранного трека недоступен.';
  syncControls();
});

search.addEventListener('input', () => {
  const value = search.value.toLocaleLowerCase('ru').trim();
  [['.album-card', 'albums-empty'], ['.playlist-card', 'playlists-empty']].forEach(([selector, emptyId]) => {
    const cards = [...document.querySelectorAll(selector)];
    cards.forEach(card => { card.hidden = !card.dataset.search.includes(value); });
    document.getElementById(emptyId).hidden = cards.some(card => !card.hidden);
  });
});

audio.volume = Number(volume.value);
renderQueue();
loadTrack(currentTrack);
