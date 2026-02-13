let index = 0;
const slider = document.getElementById('slider');
const totalSlides = document.querySelectorAll('.slide').length;

function changeSlide(step) {
  index = (index + step + totalSlides) % totalSlides;
  slider.style.transform = `translateX(-${index * 100}%)`;
}

function scrollToSection(selector) {
  const section = document.querySelector(selector);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function toggleLetter() {
  const envelope = document.getElementById('envelope');
  envelope.classList.toggle('open');
}

function toggleMusic() {
  const music = document.getElementById('bgMusic');
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

const musicTracks = [
  'https://www.bensound.com/bensound-music/bensound-romantic.mp3',
  'https://www.bensound.com/bensound-music/bensound-love.mp3',
  'https://www.bensound.com/bensound-music/bensound-tenderness.mp3'
];
let musicIndex = 0;

function nextMusic() {
  musicIndex = (musicIndex + 1) % musicTracks.length;
  const music = document.getElementById('bgMusic');
  const source = document.getElementById('musicSource');
  source.src = musicTracks[musicIndex];
  music.load();
  music.play();
}

// Автопрокрутка слайдера
setInterval(() => changeSlide(1), 6500);

// Генерация частиц
function createParticles(count = 20) {
  const container = document.getElementById('particles');
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (5 + Math.random() * 7) + 's';
    p.style.animationDelay = Math.random() * 4 + 's';
    container.appendChild(p);
  }
}
createParticles(28);

// Смена анимации
const themes = ['hearts', 'roses', 'stars', 'snow', 'fireworks', 'bubbles', 'leaves'];
let themeIndex = 0;

function nextAnimation() {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.className = `theme-${themes[themeIndex]}`;
  createParticles(24 + themeIndex * 4);
}