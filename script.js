const loadingBar = document.getElementById('loadingBar');
const playBtn = document.getElementById('playBtn');
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const memeVideo = document.getElementById('memeVideo');
const loadingBarContainer = document.querySelector('.loading-bar-container');

let progress = 0;

const startLoading = () => {
  progress = 0;
  loadingBar.style.width = '0%';
  loadingBarContainer.style.display = 'block';
  playBtn.classList.add('hidden');

  const loadInterval = setInterval(() => {
    progress += 2;
    loadingBar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(loadInterval);
      loadingBarContainer.style.display = 'none';
      playBtn.classList.remove('hidden');
    }
  }, 80);
};

playBtn.addEventListener('click', () => {
  screen1.classList.add('hidden');
  screen2.classList.remove('hidden');
  memeVideo.currentTime = 0;
  memeVideo.play();
});

memeVideo.addEventListener('ended', () => {
  screen2.classList.add('hidden');
  screen1.classList.remove('hidden');
  loadingBarContainer.style.display = 'none';
  playBtn.classList.add('hidden');
});

window.addEventListener('load', startLoading);
