function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

/* Envelope + sparkles */
function openEnvelope() {
  const env = document.querySelector(".envelope");
  env.classList.toggle("open");

  if (env.classList.contains("open")) {
    const box = document.querySelector(".sparkles");
    for (let i = 0; i < 8; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.innerText = "✨";
      s.style.left = Math.random() * 80 + "%";
      s.style.top = "60%";
      box.appendChild(s);
      setTimeout(() => s.remove(), 1600);
    }
  }
}

/* Cassette */
let playing = false;
function toggleSong() {
  const song = document.getElementById("song");
  const tapes = document.querySelectorAll(".tape");

  if (!playing) {
    song.play();
    tapes.forEach(t => t.classList.add("spin"));
  } else {
    song.pause();
    tapes.forEach(t => t.classList.remove("spin"));
  }
  playing = !playing;
}

/* Petals */
setInterval(() => {
  const p = document.createElement("div");
  p.className = "petal";
  p.innerText = "🌸";
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = 6 + Math.random() * 6 + "s";
  document.getElementById("petals").appendChild(p);
  setTimeout(() => p.remove(), 12000);
}, 400);
