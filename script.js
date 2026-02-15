// Helpers
const $ = (s) => document.querySelector(s);
const rand = (min, max) => Math.random() * (max - min) + min;

// Elements
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
const card = $("#card");
const final = $("#final");
const againBtn = $("#againBtn");
const hintText = $("#hintText");

const music = $("#music");
const musicBtn = $("#musicBtn");

const celebration = $("#celebration");
const callScreen = $("#callScreen");
const acceptBtn = $("#acceptBtn");
const declineBtn = $("#declineBtn");

let musicOn = false;

// ---------- Music ----------
function setMusicUI() {
  musicBtn.textContent = musicOn ? "🔈 Music On" : "🎵 Play Music";
}

async function startMusic() {
  try {
    music.volume = 0.8;
    await music.play();
    musicOn = true;
    setMusicUI();
  } catch (e) {
    // blocked until user click
    musicOn = false;
    setMusicUI();
  }
}

function stopMusic() {
  music.pause();
  musicOn = false;
  setMusicUI();
}

musicBtn.addEventListener("click", async () => {
  if (!musicOn) await startMusic();
  else stopMusic();
});

// Start music on first click anywhere (helps autoplay policy)
window.addEventListener("click", async () => {
  if (!musicOn) await startMusic();
}, { once: true });

// ---------- No Button Runs Away ----------
const noLines = [
  "Nope button is shy 😅",
  "Hehe try again 🫣",
  "You can’t press that 🙈",
  "Only YES today 😇",
  "Nice try 😌"
];

let noCount = 0;

function flee() {
  // random movement within a safe range
  const x = rand(-140, 140);
  const y = rand(-90, 90);

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  noCount++;
  hintText.textContent = noLines[noCount % noLines.length];
}

noBtn.addEventListener("mouseenter", flee);
noBtn.addEventListener("click", flee);

// ---------- Emoji Confetti ----------
function rainEmojis() {
  const emojis = ["💖","💘","💕","💓","✨","🎉","🌸"];
  for (let i = 0; i < 55; i++) {
    const e = document.createElement("span");
    e.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    e.style.position = "fixed";
    e.style.left = Math.random() * 100 + "vw";
    e.style.top = "-30px";
    e.style.fontSize = rand(22, 36) + "px";
    e.style.zIndex = 300;
    e.style.pointerEvents = "none";
    e.style.animation = `fall ${rand(2.2, 4.2)}s linear`;
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 4500);
  }
}

// Add fall animation once
const style = document.createElement("style");
style.innerHTML = `
@keyframes fall{
  to{ transform: translateY(110vh) rotate(360deg); }
}`;
document.head.appendChild(style);

// ---------- Celebration ----------
function showCelebration() {
  document.body.classList.add("shake");
  celebration.classList.remove("hidden");
  rainEmojis();

  setTimeout(() => {
    celebration.classList.add("hidden");
    document.body.classList.remove("shake");
  }, 1200);
}

// ---------- YES Flow (Call Surprise) ----------
yesBtn.addEventListener("click", async () => {
  await startMusic();

  showCelebration();

  // show incoming call after short dramatic delay
  setTimeout(() => {
    callScreen.classList.remove("hidden");
  }, 900);
});

declineBtn.addEventListener("click", () => {
  callScreen.classList.add("hidden");
  hintText.textContent = "Aww 😭 Try Accept… 💕";
  showCelebration();
});

acceptBtn.addEventListener("click", async () => {
  callScreen.classList.add("hidden");
card.classList.add("hidden");
  final.classList.remove("hidden");
  // extra hype + louder music moment
  try { music.volume = 1; } catch {}
  showCelebration();
  rainEmojis();

  // show final
  setTimeout(() => {
    card.classList.add("hidden");
    final.classList.remove("hidden");
    try { music.volume = 0.85; } catch {}
  }, 900);
});

// ---------- Replay ----------
againBtn.addEventListener("click", () => {
  final.classList.add("hidden");
  card.classList.remove("hidden");
  noBtn.style.transform = "translate(0,0)";
  noCount = 0;
  hintText.textContent = "Tip: the “No” button is shy 😅";
});

// Init
setMusicUI();
