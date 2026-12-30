const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const player = document.getElementById("youtubePlayer");
const ORIGIN = "https://www.youtube-nocookie.com";
let isPlaying = false;

function send(message) {
  player.contentWindow.postMessage(JSON.stringify(message), ORIGIN);
}

function setPlaying(playing, label) {
  isPlaying = playing;
  musicButton.classList.toggle("playing", playing);
  musicButton.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = label || (playing ? "Pause Music" : "Play Music");
  musicButton.setAttribute("aria-label", label || (playing ? "Pause graduation music" : "Play graduation music"));
}

// Ask the player to report its state, so the button stays accurate.
function listen() { send({ event: "listening" }); }
player.addEventListener("load", listen);

window.addEventListener("message", (event) => {
  if (event.origin !== ORIGIN || event.source !== player.contentWindow) return;
  let data;
  try { data = JSON.parse(event.data); } catch { return; }
  const state = data.event === "onStateChange" ? data.info : data.info?.playerState;
  if (state === 1) setPlaying(true);
  if (state === 0 || state === 2) setPlaying(false);
  if (data.event === "onError") setPlaying(false, "Music unavailable");
});

musicButton.addEventListener("click", () => {
  listen();
  send({ event: "command", func: isPlaying ? "pauseVideo" : "playVideo", args: [] });
  setPlaying(!isPlaying);
});

// Confetti, only in response to the candles.
function celebrate() {
  const root = document.getElementById("particles");
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement("span");
    piece.className = "particle";
    piece.textContent = ["✦", "★", "▮", "●"][i % 4];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.5}s`;
    root.appendChild(piece);
    setTimeout(() => piece.remove(), 8000);
  }
}

const cake = document.getElementById("cakeArt");
const cakeButton = document.getElementById("cakeButton");
cakeButton.addEventListener("click", () => {
  const out = cake.classList.toggle("out");
  cakeButton.textContent = out ? "Light the candles" : "Blow out the candles";
  cake.setAttribute("aria-label", `Three-tier graduation cake with a cap and three ${out ? "unlit" : "lit"} candles`);
  document.getElementById("cakeMessage").textContent = out ? "Wish made. Here’s to you, Jojy!" : "";
  if (out) celebrate();
});

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
