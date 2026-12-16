const loadingBar = document.getElementById('loadingBar');
const playBtn = document.getElementById('playBtn');
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const memeVideo = document.getElementById('memeVideo');
const loadingBarContainer = document.querySelector('.loading-bar-container');

let progress = 0;

// ===== تشغيل شريط التحميل =====
const startLoading = () => {
  progress = 0;
  loadingBar.style.width = '0%';
  loadingBarContainer.style.display = 'block';
  playBtn.classList.add('hidden');

  const loadInterval = setInterval(() => {
    progress += 2; // سرعة متوسطة (كل 0.1 ثانية يزيد 2%)
    loadingBar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(loadInterval);
      // إخفاء شريط التحميل وإظهار زر التشغيل
      loadingBarContainer.style.display = 'none';
      playBtn.classList.remove('hidden');
    }
  }, 80);
};

// ===== عند الضغط على زر التشغيل =====
playBtn.addEventListener('click', () => {
  screen1.classList.add('hidden');
  screen2.classList.remove('hidden');
  memeVideo.currentTime = 0;
  memeVideo.play();
});

// ===== عند انتهاء الفيديو: العودة للخلفية + الشعار فقط =====
memeVideo.addEventListener('ended', () => {
  screen2.classList.add('hidden');
  screen1.classList.remove('hidden');

  // إخفاء شريط التحميل وزر التشغيل (يظهر الشعار فقط)
  loadingBarContainer.style.display = 'none';
  playBtn.classList.add('hidden');
});

// ===== بدء التشغيل عند تحميل الصفحة =====
window.addEventListener('load', startLoading);