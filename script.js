const cyclingText = document.getElementById("cycling-text");
const audio = document.getElementById("bg-music");
const button = document.getElementById("start-button");
const container = document.querySelector(".container");

const schedule = [
  { time: 0.5, text: "2 + 2 = 4 oh wait" },
  { time: 2.5, text: "4 letters in chinese" },
  { time: 3.5, text: "wǒ xǐ huān nǐ" },
  { time: 4.5, text: "wǒ hěn ài nǐ" },
  { time: 5.5, text: "zài nǐ xīn lǐ" },
  { time: 6.5, text: "nǐ hěn měi lì" }
];

button.addEventListener("click", () => {
  button.style.display = "none";
  container.style.display = "flex";

  audio.play().catch(e => console.warn("Audio autoplay error", e));

  schedule.forEach(({ time, text }) => {
    setTimeout(() => {
      cyclingText.textContent = text;
      cyclingText.classList.remove("animate");
      void cyclingText.offsetWidth; // restart animation
      cyclingText.classList.add("animate");
    }, time * 1000);
  });

  spawnHearts(); // mulai animasi rosie
});

function spawnHearts() {
  const container = document.getElementById("love-container");

  setInterval(() => {
    const rosie = document.createElement("div");
    rosie.classList.add("rosie");
    rosie.textContent = "rosie";

    const size = Math.random() * 20 + 20; // font size 20–40px
    const left = Math.random() * 100; // posisi horizontal

    rosie.style.fontSize = `${size}px`;
    rosie.style.left = `${left}%`;

    container.appendChild(rosie);

    setTimeout(() => {
      rosie.remove();
    }, 6000);
  }, 300); // tiap 300ms muncul
}
