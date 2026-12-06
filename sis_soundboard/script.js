const sounds = [
  { name: "Play", src: "sons/play-cassette-on.mpeg" },
  { name: "Henshin", src: "sons/henshin-scream-on-cassette-on.mpeg"}
];

const grid = document.getElementById("sound-grid");
const stopBtn = document.getElementById("stop-btn");
const audioElements = [];

sounds.forEach((sound, index) => {
  const audio = new Audio(sound.src);
  audioElements.push(audio);

  const card = document.createElement("div");
  card.classList.add("sound-card");
  card.innerHTML = `
    <span class="sound-title">${sound.name}</span>
  `;

  card.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play();
    card.classList.add("playing");
  });

  audio.addEventListener("ended", () => {
    card.classList.remove("playing");
  });

  grid.appendChild(card);
});

stopBtn.addEventListener("click", () => {
  audioElements.forEach((audio, index) => {
    audio.pause();
    audio.currentTime = 0;
    grid.children[index].classList.remove("playing");
  });
});