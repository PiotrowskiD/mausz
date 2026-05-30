// ── Edytuj tutaj, aby spersonalizować stronę ───────────────────────────────
const CONFIG = {
  babyName: "Aleksander",
  heroTitle: "Dobranocki dla Aleksandra",
  heroSubtitle: "Bajki na dobranoc czytane przez Twoich przyjaciół z Mausz. Wybierz historię i słuchaj. 🌙",
  fallbackImage: "assets/mausz-czyta.jpeg",
  manifest: "data/recordings.json",
};
// ───────────────────────────────────────────────────────────────────────────

const VIDEO_EXT = ["mp4", "webm", "mov", "m4v", "ogv"];
const AUDIO_EXT = ["mp3", "m4a", "wav", "ogg", "oga", "aac"];

function kindOf(file) {
  const ext = (file.split(".").pop() || "").toLowerCase();
  if (VIDEO_EXT.includes(ext)) return "video";
  if (AUDIO_EXT.includes(ext)) return "audio";
  return "audio";
}

function applyConfig() {
  document.getElementById("hero-title").textContent = CONFIG.heroTitle;
  document.getElementById("hero-subtitle").textContent = CONFIG.heroSubtitle;
  document.title = `Mausz czyta — dobranocki dla ${CONFIG.babyName}`;
}

function placeholder(html) {
  const grid = document.getElementById("recordings");
  grid.innerHTML = `<div class="placeholder">${html}</div>`;
}

function buildCard(item) {
  const kind = kindOf(item.file);
  const thumb = item.photo || CONFIG.fallbackImage;
  const badge = kind === "video" ? "🎬 Wideo" : "🎧 Nagranie";

  const card = document.createElement("button");
  card.type = "button";
  card.className = "card";
  card.innerHTML = `
    <div class="card-thumb">
      <img src="${thumb}" alt="" loading="lazy">
      <span class="card-badge">${badge}</span>
      <span class="card-play"><span></span></span>
    </div>
    <div class="card-info">
      <h2 class="card-title"></h2>
      <p class="card-reader"></p>
    </div>`;
  card.querySelector(".card-title").textContent = item.title || "Dobranocka";
  card.querySelector(".card-reader").textContent = item.reader ? `czyta: ${item.reader}` : "";
  card.addEventListener("click", () => openPlayer(item, kind));
  return card;
}

function render(items) {
  const grid = document.getElementById("recordings");
  grid.innerHTML = "";
  if (!Array.isArray(items) || items.length === 0) {
    placeholder("<strong>Już wkrótce!</strong>Pierwsze dobranocki pojawią się tutaj, gdy tylko ktoś doda swoje nagranie.");
    return;
  }
  items.forEach((item) => grid.appendChild(buildCard(item)));
}

// ── Player modal ───────────────────────────────────────────────────────────
const modal = document.getElementById("player-modal");
const modalBody = document.getElementById("modal-body");
const modalTitle = document.getElementById("modal-title");
const modalReader = document.getElementById("modal-reader");

function openPlayer(item, kind) {
  modalBody.innerHTML = "";
  if (kind === "video") {
    const video = document.createElement("video");
    video.src = item.file;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    if (item.photo) video.poster = item.photo;
    modalBody.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.photo || CONFIG.fallbackImage;
    img.alt = "";
    const audio = document.createElement("audio");
    audio.src = item.file;
    audio.controls = true;
    audio.autoplay = true;
    modalBody.appendChild(img);
    modalBody.appendChild(audio);
  }
  modalTitle.textContent = item.title || "Dobranocka";
  modalReader.textContent = item.reader ? `czyta: ${item.reader}` : "";
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePlayer() {
  const media = modalBody.querySelector("video, audio");
  if (media) media.pause();
  modalBody.innerHTML = "";
  modal.hidden = true;
  document.body.style.overflow = "";
}

modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closePlayer));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closePlayer();
});

// ── Bootstrap ──────────────────────────────────────────────────────────────
applyConfig();
fetch(CONFIG.manifest, { cache: "no-store" })
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then(render)
  .catch((err) => {
    console.error("Nie udało się wczytać nagrań:", err);
    placeholder("<strong>Ups!</strong>Nie udało się wczytać listy dobranocek. Sprawdź plik <code>data/recordings.json</code>.");
  });
