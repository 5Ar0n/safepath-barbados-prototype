// Navigation
let currentScreen = 'screen-home';

function navigateTo(screenId) {
  const current = document.getElementById(currentScreen);
  const target = document.getElementById(screenId);
  
  if (current) current.classList.remove('active');
  if (target) target.classList.add('active');
  
  currentScreen = screenId;
  
  // Update bottom nav
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  if (screenId === 'screen-home') {
    document.querySelectorAll('.nav-item')[1].classList.add('active');
  } else if (screenId === 'screen-route') {
    document.querySelectorAll('.nav-item')[0].classList.add('active');
    initMap();
  } else if (screenId === 'screen-report') {
    document.querySelectorAll('.nav-item')[2].classList.add('active');
  }

  // Reset quiz when navigating to Find Your Path from outside
  if (screenId === 'screen-findpath' && currentScreen !== 'screen-callback') {
    resetQuiz();
  }

  // Scroll to top
  if (target) target.scrollTop = 0;
}

// Map initialization
let map = null;
function initMap() {
  if (map) return;
  
  setTimeout(() => {
    const mapEl = document.getElementById('map');
    if (!mapEl) return;
    
    map = L.map('map').setView([13.0975, -59.6167], 14);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    // Illustrative risk on specific road segments (polylines)
    // Roebuck Street — high risk
    L.polyline([
      [13.0955, -59.6135],
      [13.0970, -59.6140],
      [13.0985, -59.6148],
      [13.1000, -59.6155]
    ], { color: '#ff4757', weight: 6, opacity: 0.8 }).addTo(map).bindPopup('Roebuck St — High risk (illustrative)');

    // Bay Street — moderate risk
    L.polyline([
      [13.0920, -59.6180],
      [13.0935, -59.6165],
      [13.0950, -59.6150],
      [13.0960, -59.6138]
    ], { color: '#ffa502', weight: 6, opacity: 0.8 }).addTo(map).bindPopup('Bay St — Moderate risk (illustrative)');

    // Broad Street — low risk
    L.polyline([
      [13.0960, -59.6180],
      [13.0968, -59.6168],
      [13.0975, -59.6155],
      [13.0980, -59.6140]
    ], { color: '#2ed573', weight: 6, opacity: 0.8 }).addTo(map).bindPopup('Broad St — Low risk (illustrative)');

    // Tudor Street — moderate risk
    L.polyline([
      [13.0990, -59.6175],
      [13.0998, -59.6160],
      [13.1005, -59.6145]
    ], { color: '#ffa502', weight: 5, opacity: 0.7 }).addTo(map).bindPopup('Tudor St — Moderate risk (illustrative)');

    // Wharf Road — high risk
    L.polyline([
      [13.0930, -59.6195],
      [13.0942, -59.6185],
      [13.0955, -59.6175],
      [13.0965, -59.6165]
    ], { color: '#ff4757', weight: 6, opacity: 0.8 }).addTo(map).bindPopup('Wharf Rd — High risk (illustrative)');

    // Route markers
    L.marker([13.0975, -59.6167]).addTo(map).bindPopup('Bridgetown');
    L.marker([13.1150, -59.6350]).addTo(map).bindPopup('Warrens');

    setTimeout(() => map.invalidateSize(), 100);
  }, 300);
}

// Time pills
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('pill')) {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// Report type selection
function selectReportType(el) {
  document.querySelectorAll('.report-type').forEach(t => t.classList.remove('selected'));
  el.classList.add('selected');
}

// Submit report
function submitReport() {
  navigateTo('screen-report-confirm');
}

// Quiz
let currentQuizStep = 1;

function nextQuizStep(btn) {
  btn.style.borderColor = 'var(--primary)';
  btn.style.background = 'rgba(108, 99, 255, 0.1)';
  
  setTimeout(() => {
    const current = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
    currentQuizStep++;
    const next = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
    
    if (current) current.classList.remove('active');
    if (next) next.classList.add('active');
  }, 200);
}

// Multi-select step (step 2)
function nextQuizStepMulti() {
  const checked = document.querySelectorAll('.quiz-step[data-step="2"] input[type="checkbox"]:checked');
  if (checked.length === 0) {
    // Highlight that at least one must be selected
    document.querySelector('.quiz-hint').style.color = '#ff4757';
    return;
  }
  const current = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  currentQuizStep++;
  const next = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  if (current) current.classList.remove('active');
  if (next) next.classList.add('active');
}

function showResults() {
  setTimeout(() => {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');
  }, 200);
}

function resetQuiz() {
  currentQuizStep = 1;
  document.getElementById('quiz-container').classList.remove('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  
  document.querySelectorAll('.quiz-step').forEach(step => step.classList.remove('active'));
  document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
  
  document.querySelectorAll('.quiz-option').forEach(opt => {
    opt.style.borderColor = '';
    opt.style.background = '';
  });

  // Clear checkboxes
  document.querySelectorAll('.quiz-checkbox input').forEach(cb => cb.checked = false);

  // Reset hint color
  const hint = document.querySelector('.quiz-hint');
  if (hint) hint.style.color = '';
}

// Time selection (callback form)
function selectTime(btn) {
  document.querySelectorAll('.time-option').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

// Community Board filter
function filterBoard(category, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  
  document.querySelectorAll('.board-item').forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
}


