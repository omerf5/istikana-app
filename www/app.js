/* ================= مكتبة الرموز الهندسية SVG ================= */
const ICONS = {
  sun: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
    </svg>
  `,
  moon: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `,
  play: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="6 4 20 12 6 20 6 4"></polygon>
    </svg>
  `,
  pause: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1"></rect>
      <rect x="14" y="4" width="4" height="16" rx="1"></rect>
    </svg>
  `,
  volumeHigh: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
    </svg>
  `,
  volumeLow: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  `,
  volumeMute: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <line x1="23" y1="9" x2="17" y2="15"></line>
      <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>
  `,
  hourglass: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h12M6 22h12"></path>
      <path d="M8 2v4a4 4 0 0 0 4 4 4 4 0 0 0 4-4V2"></path>
      <path d="M8 22v-4a4 4 0 0 1 4-4 4 4 0 0 1 4 4v4"></path>
    </svg>
  `,
  musicNote: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  `,
  plus: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  `,
  trash: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
      <path d="M10 11v6M14 11v6"></path>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
    </svg>
  `
};

/* ================= مولّد الأرقام الرقمية 7-Segment ================= */
const DIGIT_MAP = {
  '0': [1, 1, 1, 1, 1, 1, 0],
  '1': [0, 1, 1, 0, 0, 0, 0],
  '2': [1, 1, 0, 1, 1, 0, 1],
  '3': [1, 1, 1, 1, 0, 0, 1],
  '4': [0, 1, 1, 0, 0, 1, 1],
  '5': [1, 0, 1, 1, 0, 1, 1],
  '6': [1, 0, 1, 1, 1, 1, 1],
  '7': [1, 1, 1, 0, 0, 0, 0],
  '8': [1, 1, 1, 1, 1, 1, 1],
  '9': [1, 1, 1, 1, 0, 1, 1]
};

function renderSingleSegmentDigit(ch) {
  const segs = DIGIT_MAP[ch] || DIGIT_MAP['0'];
  const cls = (on) => (on ? 'seg-on' : 'seg-off');

  return `
    <svg class="seg-digit-svg" viewBox="0 0 56 96" aria-hidden="true">
      <polygon class="${cls(segs[0])}" points="10,4 46,4 40,13 16,13"></polygon>
      <polygon class="${cls(segs[5])}" points="5,9 14,16 14,41 5,46"></polygon>
      <polygon class="${cls(segs[1])}" points="51,9 51,46 42,41 42,16"></polygon>
      <polygon class="${cls(segs[6])}" points="9,48 16,43 40,43 47,48 40,53 16,53"></polygon>
      <polygon class="${cls(segs[4])}" points="5,50 14,55 14,80 5,87"></polygon>
      <polygon class="${cls(segs[2])}" points="51,50 51,87 42,80 42,55"></polygon>
      <polygon class="${cls(segs[3])}" points="10,92 16,83 40,83 46,92"></polygon>
    </svg>
  `;
}

/* مولّد أرقام الساعة الليلية: سميكة ونظيفة بدون أي أجزاء باهتة من الخلف */
const NIGHT_DIGIT_PATHS = {
  '0': [
    'M16 4 H58 L51 18 H23 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z',
    'M11 93 L2 83 V52 L16 58 V80 Z',
    'M16 44 L2 50 V19 L11 9 L20 22 Z'
  ],
  '1': [
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z'
  ],
  '2': [
    'M16 4 H58 L51 18 H23 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M11 93 L2 83 V52 L16 58 V80 Z',
    'M16 98 L23 84 H51 L58 98 Z'
  ],
  '3': [
    'M16 4 H58 L51 18 H23 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z'
  ],
  '4': [
    'M16 44 L2 50 V19 L11 9 L20 22 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z'
  ],
  '5': [
    'M16 4 H58 L51 18 H23 Z',
    'M16 44 L2 50 V19 L11 9 L20 22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z'
  ],
  '6': [
    'M16 4 H58 L51 18 H23 Z',
    'M16 44 L2 50 V19 L11 9 L20 22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M11 93 L2 83 V52 L16 58 V80 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z'
  ],
  '7': [
    'M16 4 H58 L51 18 H23 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z'
  ],
  '8': [
    'M16 4 H58 L51 18 H23 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z',
    'M11 93 L2 83 V52 L16 58 V80 Z',
    'M16 44 L2 50 V19 L11 9 L20 22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z'
  ],
  '9': [
    'M16 4 H58 L51 18 H23 Z',
    'M16 44 L2 50 V19 L11 9 L20 22 Z',
    'M63 9 L72 19 V50 L58 44 V22 Z',
    'M15 51 L24 44 H50 L59 51 L50 58 H24 Z',
    'M58 58 L72 52 V83 L63 93 L54 80 Z',
    'M16 98 L23 84 H51 L58 98 Z'
  ]
};

function renderNightDigits(str) {
  let html = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const paths = NIGHT_DIGIT_PATHS[ch] || NIGHT_DIGIT_PATHS['0'];
    const isOne = ch === '1';
    const viewBox = isOne ? '46 0 34 102' : '0 0 74 102';
    html += `
      <svg class="night-digit-svg" viewBox="${viewBox}" aria-hidden="true">
        ${paths.map((d) => `<path d="${d}"></path>`).join('')}
      </svg>
    `;
  }
  return html;
}

function renderDigitalClockString(str, options = {}) {
  const { unitSuffix = '', percentSuffix = '' } = options;
  let html = '<span class="seg-display">';

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === ':') {
      html += `
        <span class="seg-colon-wrap" aria-hidden="true">
          <span class="seg-dot"></span>
          <span class="seg-dot"></span>
        </span>
      `;
    } else if (DIGIT_MAP[ch]) {
      html += renderSingleSegmentDigit(ch);
    }
  }

  if (percentSuffix) {
    html += `<span class="seg-percent-sign">${percentSuffix}</span>`;
  }
  if (unitSuffix) {
    html += `<span class="seg-unit-label">${unitSuffix}</span>`;
  }

  html += '</span>';
  return html;
}

/* ================= النجوم في وسط الشاشة ================= */
(function createCenterStars() {
  const starsLayer = document.getElementById('starsLayer');
  if (!starsLayer) return;
  starsLayer.innerHTML = '';

  for (let i = 0; i < 52; i++) {
    const star = document.createElement('span');
    star.className = 'star';

    const size = (Math.random() * 2.8 + 1.8).toFixed(1);
    const top = (Math.random() * 76 + 12).toFixed(2);
    const left = (Math.random() * 76 + 12).toFixed(2);
    const dur = (Math.random() * 7 + 6).toFixed(1) + 's';
    const delay = '-' + (Math.random() * 8).toFixed(1) + 's';
    const dx = ((Math.random() - 0.5) * 44).toFixed(1) + 'px';
    const dy = ((Math.random() - 0.5) * 44).toFixed(1) + 'px';
    const minOp = (Math.random() * 0.25 + 0.3).toFixed(2);
    const maxOp = (Math.random() * 0.3 + 0.68).toFixed(2);

    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.top = top + '%';
    star.style.left = left + '%';
    star.style.setProperty('--dur', dur);
    star.style.animationDelay = delay;
    star.style.setProperty('--dx', dx);
    star.style.setProperty('--dy', dy);
    star.style.setProperty('--min-op', minOp);
    star.style.setProperty('--max-op', maxOp);

    starsLayer.appendChild(star);
  }
})();

/* ================= قاعدة بيانات IndexedDB للحفظ الدائم ================= */
const DB_NAME = 'IstikanaAudioDB';
const DB_VERSION = 1;
const STORE_NAME = 'customTracks';
let dbInstance = null;

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB غير مدعوم في هذا المتصفح'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      resolve(dbInstance);
    };

    request.onerror = (event) => {
      reject(event.target.error || new Error('فشل فتح قاعدة البيانات'));
    };
  });
}

async function saveTrackToDB(record) {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record);
    req.onsuccess = () => resolve();
    req.onerror = (e) => reject(e.target.error);
  });
}

async function getSavedTracksFromDB() {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = (e) => reject(e.target.error);
  });
}

async function deleteTrackFromDB(id) {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = (e) => reject(e.target.error);
  });
}

/* ================= تشغيل التطبيق ================= */
document.addEventListener('DOMContentLoaded', async () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const clockModeBtn = document.getElementById('clockModeBtn');
  const clockOverlay = document.getElementById('clockOverlay');
  const exitClockBtn = document.getElementById('exitClockBtn');
  const clockHours = document.getElementById('clockHours');
  const clockMinutes = document.getElementById('clockMinutes');
  const clockColon = document.getElementById('clockColon');
  const clockAmPm = document.getElementById('clockAmPm');

  const audio = document.getElementById('audioPlayer');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon = document.getElementById('playIcon');
  const playLabel = document.getElementById('playLabel');
  const breathingRing = document.getElementById('breathingRing');
  const currentTrackTitle = document.getElementById('currentTrackTitle');
  const playerStatus = document.getElementById('playerStatus');

  const muteBtn = document.getElementById('muteBtn');
  const muteIcon = document.getElementById('muteIcon');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumePercent = document.getElementById('volumePercent');

  const timerIcon = document.getElementById('timerIcon');
  const libraryIcon = document.getElementById('libraryIcon');
  const addIcon = document.getElementById('addIcon');

  const hoursInput = document.getElementById('hoursInput');
  const minutesInput = document.getElementById('minutesInput');
  const toggleTimerBtn = document.getElementById('toggleTimerBtn');
  const countdownDisplay = document.getElementById('countdownDisplay');
  const presetBtns = document.querySelectorAll('.btn-preset');

  const trackListEl = document.getElementById('trackList');
  const addMusicBtn = document.getElementById('addMusicBtn');
  const fileInput = document.getElementById('fileInput');

  if (timerIcon) timerIcon.innerHTML = ICONS.hourglass;
  if (libraryIcon) libraryIcon.innerHTML = ICONS.musicNote;
  if (addIcon) addIcon.innerHTML = ICONS.plus;

  if (clockColon) {
    clockColon.innerHTML = `
      <span class="night-colon-wrap" aria-hidden="true">
        <span class="night-colon-dot"></span>
        <span class="night-colon-dot"></span>
      </span>
    `;
  }

  function formatTrackTitle(title) {
    if (/^\d+$/.test(title)) {
      return renderDigitalClockString(title);
    }
    return escapeHtml(title);
  }

  function enhanceTimeInputs() {
    [hoursInput, minutesInput].forEach((inp) => {
      if (!inp || inp.dataset.digitalReady) return;
      inp.dataset.digitalReady = '1';
      inp.classList.add('digital-native-input');

      const viewBox = document.createElement('div');
      viewBox.className = 'digital-field-view';
      inp.parentElement.appendChild(viewBox);

      const syncView = () => {
        const cleanVal = String(Math.max(0, parseInt(inp.value, 10) || 0));
        viewBox.innerHTML = renderDigitalClockString(cleanVal);
      };

      inp.addEventListener('input', syncView);
      inp.addEventListener('change', syncView);
      syncView();
    });
  }

  function enhancePresetButtons() {
    presetBtns.forEach((btn) => {
      if (btn.dataset.digitalReady) return;
      btn.dataset.digitalReady = '1';
      const mins = parseInt(btn.dataset.mins, 10) || 0;
      if (mins >= 60) {
        const hrs = Math.floor(mins / 60);
        btn.innerHTML = renderDigitalClockString(String(hrs), { unitSuffix: 'س' });
      } else {
        btn.innerHTML = renderDigitalClockString(String(mins), { unitSuffix: 'د' });
      }
    });
  }

  enhanceTimeInputs();
  enhancePresetButtons();

  /* ================= منطق وضع الساعة الليلية ================= */
  let clockTimer = null;
  let wakeLock = null;
  let colonVisible = true;

  function renderNightClock() {
    if (!clockHours || !clockMinutes || !clockAmPm) return;
    const now = new Date();
    const h24 = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, '0');
    const ampm = h24 >= 12 ? 'PM' : 'AM';

    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;

    clockHours.innerHTML = renderNightDigits(String(h12).padStart(2, '0'));
    clockMinutes.innerHTML = renderNightDigits(mins);
    clockAmPm.textContent = ampm;

    colonVisible = !colonVisible;
    if (clockColon) {
      clockColon.style.opacity = colonVisible ? '1' : '0.14';
    }
  }

  async function enableClockOrientationAndWakeLock() {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (_) {}

    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        await screen.orientation.lock('landscape');
      }
    } catch (_) {}

    try {
      if ('wakeLock' in navigator && navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch (_) {}
  }

  async function disableClockOrientationAndWakeLock() {
    try {
      if (wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch (_) {}

    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (_) {}

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (_) {}
  }

  function openClockMode() {
    if (!clockOverlay) return;
    clockOverlay.classList.remove('hidden');
    colonVisible = true;
    renderNightClock();

    clearInterval(clockTimer);
    clockTimer = setInterval(renderNightClock, 1000);
    enableClockOrientationAndWakeLock();
  }

  function closeClockMode() {
    if (!clockOverlay) return;
    clockOverlay.classList.add('hidden');
    clearInterval(clockTimer);
    clockTimer = null;
    disableClockOrientationAndWakeLock();
  }

  if (clockModeBtn) {
    clockModeBtn.addEventListener('click', openClockMode);
  }
  if (exitClockBtn) {
    exitClockBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeClockMode();
    });
  }
  if (clockOverlay) {
    clockOverlay.addEventListener('dblclick', closeClockMode);
  }

  document.addEventListener('visibilitychange', () => {
    if (clockOverlay && !clockOverlay.classList.contains('hidden') && document.visibilityState === 'visible') {
      renderNightClock();
      enableClockOrientationAndWakeLock();
    }
  });

  let baseVolume = 0.85;
  let lastVolume = 85;
  let isMuted = false;
  let timerEndTime = null;
  let timerInterval = null;
  let fadingNow = false;
  let pendingDeleteId = null;

  const tracks = [
    { id: 'default-123', title: 'الصوت الأساسي', src: './123.mp3', isDefault: true }
  ];
  let currentIndex = 0;

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function setStatus(msg, isError = false) {
    if (!playerStatus) return;
    playerStatus.textContent = msg;
    playerStatus.classList.toggle('error-state', Boolean(isError));
  }

  function updatePlayUI(playing) {
    if (playPauseBtn) playPauseBtn.classList.toggle('is-playing', playing);
    if (breathingRing) breathingRing.classList.toggle('playing', playing);
    if (playIcon) playIcon.innerHTML = playing ? ICONS.pause : ICONS.play;
    if (playLabel) playLabel.textContent = playing ? 'إيقاف' : 'تشغيل';
  }

  function updateTimerButtonUI(active) {
    if (!toggleTimerBtn) return;
    toggleTimerBtn.classList.toggle('is-active', active);
    toggleTimerBtn.textContent = active ? 'إلغاء' : 'تفعيل المؤقت';
  }

  function renderTracks() {
    if (!trackListEl) return;
    trackListEl.innerHTML = '';

    tracks.forEach((track, idx) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'track-item-wrapper' + (idx === currentIndex ? ' active' : '');

      const topRow = document.createElement('div');
      topRow.className = 'track-item-top';

      const selectArea = document.createElement('div');
      selectArea.className = 'track-select-area';
      selectArea.innerHTML = `
        <span class="track-title-group">
          <span class="icon-slot icon-sm">${ICONS.musicNote}</span>
          <span>${formatTrackTitle(track.title)}</span>
        </span>
        <span class="track-badge">${idx === currentIndex ? 'محدد' : (track.isDefault ? 'أساسي' : 'محفوظ')}</span>
      `;
      selectArea.addEventListener('click', () => {
        pendingDeleteId = null;
        selectTrack(idx, true);
      });
      topRow.appendChild(selectArea);

      if (!track.isDefault) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-delete-mini';
        delBtn.title = 'حذف هذا المقطع';
        delBtn.innerHTML = `
          <span class="icon-slot icon-sm">${ICONS.trash}</span>
          <span>حذف</span>
        `;
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          pendingDeleteId = pendingDeleteId === track.id ? null : track.id;
          renderTracks();
        });
        topRow.appendChild(delBtn);
      }

      wrapper.appendChild(topRow);

      if (!track.isDefault && pendingDeleteId === track.id) {
        const confirmBar = document.createElement('div');
        confirmBar.className = 'confirm-delete-bar';
        confirmBar.innerHTML = `<span>حذف "${escapeHtml(track.title)}" نهائياً؟</span>`;

        const btnsBox = document.createElement('div');
        btnsBox.className = 'confirm-delete-btns';

        const yesBtn = document.createElement('button');
        yesBtn.type = 'button';
        yesBtn.className = 'btn-confirm-yes';
        yesBtn.textContent = 'تأكيد الحذف';
        yesBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await removeUserTrack(track.id);
        });

        const noBtn = document.createElement('button');
        noBtn.type = 'button';
        noBtn.className = 'btn-confirm-no';
        noBtn.textContent = 'إلغاء';
        noBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          pendingDeleteId = null;
          renderTracks();
        });

        btnsBox.appendChild(yesBtn);
        btnsBox.appendChild(noBtn);
        confirmBar.appendChild(btnsBox);
        wrapper.appendChild(confirmBar);
      }

      trackListEl.appendChild(wrapper);
    });
  }

  async function removeUserTrack(trackId) {
    const idx = tracks.findIndex((t) => t.id === trackId && !t.isDefault);
    if (idx === -1) return;

    const target = tracks[idx];
    if (target.objectUrl) {
      URL.revokeObjectURL(target.objectUrl);
    }

    try {
      await deleteTrackFromDB(trackId);
    } catch (err) {
      console.error('IndexedDB delete error:', err);
    }

    const wasCurrent = idx === currentIndex;
    tracks.splice(idx, 1);
    pendingDeleteId = null;

    if (wasCurrent) {
      stopPlayback();
      selectTrack(0, false);
      setStatus('تم حذف المقطع والعودة إلى الصوت الأساسي', false);
    } else {
      if (idx < currentIndex) {
        currentIndex -= 1;
      }
      renderTracks();
    }
  }

  function selectTrack(idx, autoPlay) {
    if (!audio || !tracks[idx]) return;
    currentIndex = idx;
    const track = tracks[idx];
    audio.pause();
    audio.src = track.src;
    audio.load();
    if (currentTrackTitle) currentTrackTitle.innerHTML = formatTrackTitle(track.title);
    renderTracks();
    if (autoPlay) {
      startPlayback();
    } else {
      updatePlayUI(false);
      setStatus('جاهز للتشغيل', false);
    }
  }

  async function startPlayback() {
    if (!audio) return;
    try {
      if (!audio.getAttribute('src')) {
        audio.src = tracks[currentIndex].src;
        audio.load();
      }
      audio.muted = isMuted || baseVolume === 0;
      if (!fadingNow) {
        audio.volume = isMuted ? 0 : baseVolume;
      }
      await audio.play();
      updatePlayUI(true);
      setStatus('يعمل الآن بهدوء...', false);
    } catch (err) {
      updatePlayUI(false);
      setStatus('فشل التشغيل: ' + (err && err.message ? err.message : 'تحقق من الملف الصوتي'), true);
    }
  }

  function stopPlayback() {
    if (!audio) return;
    audio.pause();
    updatePlayUI(false);
    setStatus('متوقف مؤقتاً', false);
  }

  if (audio) {
    audio.src = './123.mp3';
    audio.load();
    audio.volume = baseVolume;

    audio.addEventListener('playing', () => {
      updatePlayUI(true);
      setStatus('يعمل الآن بهدوء...', false);
    });

    audio.addEventListener('pause', () => {
      if (!timerEndTime && !audio.ended) {
        updatePlayUI(false);
      }
    });

    audio.addEventListener('error', () => {
      updatePlayUI(false);
      const code = audio.error ? audio.error.code : 'unknown';
      setStatus('خطأ في تحميل ملف الصوت (Code: ' + code + ')', true);
    });
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!audio) return;
      if (audio.paused) {
        startPlayback();
      } else {
        stopPlayback();
      }
    });
  }

  function applyVolume(val) {
    const pct = Math.max(0, Math.min(100, parseInt(val, 10) || 0));
    if (volumeSlider) {
      volumeSlider.value = pct;
      volumeSlider.style.setProperty('--vol-percent', pct + '%');
    }
    if (volumePercent) {
      volumePercent.innerHTML = renderDigitalClockString(String(pct), { percentSuffix: '%' });
    }
    const mutedNow = isMuted || pct === 0;
    if (muteIcon) {
      muteIcon.innerHTML = mutedNow ? ICONS.volumeMute : (pct < 50 ? ICONS.volumeLow : ICONS.volumeHigh);
    }
    if (muteBtn) {
      muteBtn.classList.toggle('muted', isMuted);
    }
    baseVolume = mutedNow ? 0 : pct / 100;
    if (audio && !fadingNow) {
      audio.volume = baseVolume;
    }
  }

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10);
      if (v > 0) {
        isMuted = false;
        lastVolume = v;
      }
      applyVolume(v);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      const cur = volumeSlider ? parseInt(volumeSlider.value, 10) : 85;
      if (!isMuted && cur > 0) {
        lastVolume = cur;
        isMuted = true;
        applyVolume(0);
      } else {
        isMuted = false;
        applyVolume(lastVolume > 0 ? lastVolume : 85);
      }
    });
  }

  applyVolume(85);

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    }
    localStorage.setItem('istikana_theme', theme);
  }

  if (themeToggle) {
    setTheme(localStorage.getItem('istikana_theme') || 'dark');
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.dataset.mins, 10) || 0;
      if (hoursInput) {
        hoursInput.value = Math.floor(mins / 60);
        hoursInput.dispatchEvent(new Event('input'));
      }
      if (minutesInput) {
        minutesInput.value = mins % 60;
        minutesInput.dispatchEvent(new Event('input'));
      }
    });
  });

  function cancelTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerEndTime = null;
    fadingNow = false;
    if (audio) audio.volume = baseVolume;
    if (countdownDisplay) countdownDisplay.textContent = 'غير مفعّل';
    updateTimerButtonUI(false);
  }

  function tickTimer() {
    if (!timerEndTime) return;
    const rem = timerEndTime - Date.now();
    if (rem <= 0) {
      cancelTimer();
      stopPlayback();
      if (countdownDisplay) countdownDisplay.textContent = 'انتهى الوقت';
      setStatus('نتمنى لك نوماً هانئاً', false);
      return;
    }
    if (rem <= 30000 && audio && !audio.paused) {
      fadingNow = true;
      audio.volume = baseVolume * Math.max(0, rem / 30000);
    } else {
      fadingNow = false;
    }
    const sec = Math.ceil(rem / 1000);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const formatted = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    if (countdownDisplay) {
      countdownDisplay.innerHTML = renderDigitalClockString(formatted);
    }
  }

  if (toggleTimerBtn) {
    toggleTimerBtn.addEventListener('click', () => {
      if (timerEndTime) {
        cancelTimer();
        return;
      }

      const h = hoursInput ? Math.max(0, parseInt(hoursInput.value, 10) || 0) : 0;
      const m = minutesInput ? Math.max(0, parseInt(minutesInput.value, 10) || 0) : 0;
      const ms = (h * 3600 + m * 60) * 1000;
      if (ms <= 0) {
        if (countdownDisplay) countdownDisplay.textContent = 'حدد وقتاً أولاً';
        return;
      }
      fadingNow = false;
      if (audio) audio.volume = baseVolume;
      timerEndTime = Date.now() + ms;
      updateTimerButtonUI(true);
      if (audio && audio.paused) {
        startPlayback();
      }
      clearInterval(timerInterval);
      tickTimer();
      timerInterval = setInterval(tickTimer, 500);
    });
  }

  if (addMusicBtn && fileInput) {
    addMusicBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;

      let addedCount = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const id = 'db-' + Date.now() + '-' + i + '-' + Math.random().toString(36).slice(2, 6);
        const title = file.name.replace(/\.[^/.]+$/, '');

        try {
          await saveTrackToDB({
            id: id,
            title: title,
            blob: file,
            createdAt: Date.now()
          });
        } catch (err) {
          console.error('IndexedDB save error:', err);
        }

        const objectUrl = URL.createObjectURL(file);
        tracks.push({
          id: id,
          title: title,
          src: objectUrl,
          objectUrl: objectUrl,
          isDefault: false
        });
        addedCount += 1;
      }

      fileInput.value = '';
      if (addedCount > 0) {
        selectTrack(tracks.length - 1, true);
      }
    });
  }

  try {
    const savedRecords = await getSavedTracksFromDB();
    savedRecords.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    savedRecords.forEach((rec) => {
      if (rec && rec.blob && rec.id) {
        const objectUrl = URL.createObjectURL(rec.blob);
        tracks.push({
          id: rec.id,
          title: rec.title || 'مقطع محفوظ',
          src: objectUrl,
          objectUrl: objectUrl,
          isDefault: false
        });
      }
    });
  } catch (err) {
    console.error('IndexedDB load error:', err);
  }

  if (currentTrackTitle && tracks[currentIndex]) {
    currentTrackTitle.innerHTML = formatTrackTitle(tracks[currentIndex].title);
  }
  updatePlayUI(false);
  updateTimerButtonUI(false);
  renderTracks();
});

/* ================= تسجيل Service Worker لتفعيل PWA ================= */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.error('Service Worker registration failed:', err);
    });
  });
}
