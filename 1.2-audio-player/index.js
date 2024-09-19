const audios = [
  {
      src: 'assets/audio/beyonce.mp3',
      artist: 'Beyonce',
      song: 'Don\'t Hurt Yourself',
      img: 'assets/img/lemonade.png',
      time: '3:53',
  },
  {
      src: 'assets/audio/dontstartnow.mp3',
      artist: 'Dua Lipa',
      song: 'Don\'t Start Now',
      img: 'assets/img/dontstartnow.png',
      time: '3:23',
  }
];

const playPauseButton = document.querySelector('.play-pause-button');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const artistName = document.querySelector('.artist-name');
const songName = document.querySelector('.song-name');
const wallpaper = document.querySelector('.background-blur');
const songImage = document.querySelector('.player-image');
const imageWrapper = document.querySelector('.image-wrapper');
const progressBar = document.querySelector('.progress-bar');
const currentTime = document.querySelector('.current-time');
const totalTime = document.querySelector('.total-time');
let isPlaying = false;
let audioIndex = 0;
let currentAudio = new Audio(audios[audioIndex].src);


function playPauseAudio() {
  if (isPlaying) {
      currentAudio.pause();
      playPauseButton.style.backgroundImage = "url('assets/svg/play.png')";
      songImage.classList.remove('playing');
  } else {
      currentAudio.play();
      playPauseButton.style.backgroundImage = "url('assets/svg/pause.png')";
      songImage.classList.add('playing');
  }
  isPlaying = !isPlaying;
}


function updateCaption() {
  artistName.textContent = audios[audioIndex].artist;
  songName.textContent = audios[audioIndex].song;
  wallpaper.style.backgroundImage = `url(${audios[audioIndex].img})`;
  songImage.style.backgroundImage = `url(${audios[audioIndex].img})`;
  totalTime.textContent = audios[audioIndex].time;
}


function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateTime() {
  currentAudio.addEventListener('loadedmetadata', () => {
    progressBar.max = currentAudio.duration;
  });

  currentAudio.addEventListener('timeupdate', () => {
    progressBar.value = currentAudio.currentTime;
    currentTime.textContent = formatTime(currentAudio.currentTime);
  });
}


function playPrev() {
  currentAudio.pause();
  currentAudio.currentTime = 0;

  audioIndex = (audioIndex - 1 + audios.length) % audios.length;
  currentAudio.src = audios[audioIndex].src;
  currentAudio.load();

  isPlaying = false;
  playPauseAudio();
  updateCaption();
  updateTime();
  imageWrapper.classList.toggle('change-shadow');
}

function playNext() {
  currentAudio.pause();
  currentAudio.currentTime = 0;

  audioIndex = (audioIndex + 1) % audios.length;
  currentAudio.src = audios[audioIndex].src;
  currentAudio.load();

  isPlaying = false;
  playPauseAudio();
  updateCaption();
  updateTime();
  imageWrapper.classList.toggle('change-shadow');
}

progressBar.addEventListener('input', () => {
  currentAudio.currentTime = progressBar.value;
});

progressBar.addEventListener('change', () => {
  currentAudio.currentTime = progressBar.value;
});

currentAudio.addEventListener('ended', playNext);
updateCaption();
updateTime();

playPauseButton.addEventListener('click', playPauseAudio);
prevButton.addEventListener('click', playPrev);
nextButton.addEventListener('click', playNext);

console.log(`1. Вёрстка [+10]
    (есть кнопки Play/Pause, "Вперёд" и "Назад", прогресс-бар, отображается название и автор трека +5
    в футере есть ссылка на гитхаб автора, год создания, логотип курса со ссылкой на курс +5)
  2. Кнопка Play/Pause [+10]
    (есть кнопка Play/Pause, при клике можно запустить или остановить проигрывание +5
    внешний вид и функционал изменяется в зависимости от того, проигрывается ли трек +5)
  3. Кнопки "Вперёд" и "Назад" переключают аудиотрек. Пролистывание идет по кругу [+10]
  4. При смене аудиотрека меняется изображение - обложка аудиотрека [+10]
  5. Прогресс-бар отображает прогресс проигрывания. При перемещении ползунка меняется время проигрывания [+10]
  6. Отображается продолжительность аудиотрека и его текущее время проигрывания [+10]
  7. Cобственное оригинальное оформление равное или отличающееся в лучшую сторону по сравнению с демо [+10]`);