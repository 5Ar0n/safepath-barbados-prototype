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
    
    map = L.map('map').setView([13.0965, -59.6155], 14);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    // Cyan route line (diagonal through Bridgetown)
    L.polyline([
      [13.1050, -59.6230],
      [13.1020, -59.6210],
      [13.0980, -59.6180],
      [13.0955, -59.6155],
      [13.0920, -59.6120],
      [13.0885, -59.6090]
    ], { color: '#00e5ff', weight: 5, opacity: 0.8, dashArray: '10, 8' }).addTo(map);

    // Helper: create emoji circle marker
    function emojiMarker(lat, lng, emoji, color, size) {
      size = size || 36;
      const icon = L.divIcon({
        className: 'emoji-marker',
        html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:${size * 0.45}px;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${emoji}</div>`,
        iconSize: [size, size],
        iconAnchor: [size/2, size/2]
      });
      return L.marker([lat, lng], { icon: icon }).addTo(map);
    }

    // Incident markers scattered around Bridgetown
    emojiMarker(13.1030, -59.6215, '🚨', '#ff9800', 40).bindPopup('<strong>Crime reported</strong><br>Suspicious activity near Fontabelle. Police aware.');
    emojiMarker(13.0995, -59.6175, '🚗', '#ff4757', 38).bindPopup('<strong>Car accident</strong><br>Two-vehicle collision, New Orleans area. Minor injuries.');
    emojiMarker(13.0960, -59.6150, '🚨', '#ff4757', 36).bindPopup('<strong>Road works</strong><br>Broad St, Bridgetown. Expect delays 8am–4pm.');
    emojiMarker(13.0930, -59.6120, '⚡', '#ff4757', 36).bindPopup('<strong>Downed power line</strong><br>Lower Collymore Rock. BL&P responding.');
    emojiMarker(13.0900, -59.6095, '🌊', '#ff9800', 38).bindPopup('<strong>Flooding</strong><br>Bay Street near Carlisle Bay. Water on road.');
    emojiMarker(13.0880, -59.6070, '✓', '#2ed573', 32).bindPopup('<strong>Resolved</strong><br>Pothole repaired — Dalkeith, St Michael.');

    // Green safe point at center
    const greenDot = L.divIcon({
      className: 'emoji-marker',
      html: '<div style="width:16px;height:16px;border-radius:50%;background:#2ed573;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
    L.marker([13.0955, -59.6148], { icon: greenDot }).addTo(map);

    setTimeout(() => map.invalidateSize(), 100);
  }, 300);
}

// Time pills — removed (no longer in UI)

// Report type selection
function selectReportType(el) {
  document.querySelectorAll('.report-type').forEach(t => t.classList.remove('selected'));
  el.classList.add('selected');
}

// Submit report
function submitReport() {
  navigateTo('screen-report-confirm');
}

// Cycling recent reports on home screen
let currentSlide = 0;
function cycleReports() {
  const slides = document.querySelectorAll('.report-slide');
  if (slides.length === 0) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
setInterval(cycleReports, 5000);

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
    document.querySelector('.quiz-hint').style.color = '#ff4757';
    return;
  }
  const current = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  currentQuizStep++;
  const next = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  if (current) current.classList.remove('active');
  if (next) next.classList.add('active');
}

// Go back one quiz step
function prevQuizStep() {
  if (currentQuizStep <= 1) return;
  const current = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  currentQuizStep--;
  const prev = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
  if (current) current.classList.remove('active');
  if (prev) prev.classList.add('active');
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



// Photo upload for reports
function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('preview-img').src = e.target.result;
    document.getElementById('photo-preview').style.display = 'inline-block';
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  document.getElementById('photo-input').value = '';
  document.getElementById('preview-img').src = '';
  document.getElementById('photo-preview').style.display = 'none';
}
