// AI disclosure: drafted with Claude (AI)
// DOM queries
const photo = document.querySelector("#photo");
const player = document.querySelector("#player");
const now = document.querySelector("#now");
const monthLinks = document.querySelectorAll("[data-month]");
const months = document.querySelectorAll(".month");
const tracks = document.querySelectorAll(".track");

// Load one song, highlight it and update the "now playing" text
function playTrack(track) {
  tracks.forEach(t => t.setAttribute("aria-pressed", t === track));
  now.textContent = "Now playing: " + track.dataset.title;
  player.src = track.dataset.src;
  player.play().catch(() => { now.textContent = "Press play to hear " + track.dataset.title + "."; });
}

// Show only the chosen month and change the background shade
function showMonth(id) {
  // Swap the photo; months without one keep the placeholder
  const link = document.querySelector(`[data-month="${id}"]`);
  const name = link.dataset.photo;
  const type = name ? "jpg" : "png";
  const file = "img/" + (name || "journal");
  photo.width = link.dataset.w || 600;
  photo.height = link.dataset.h || 400;
  photo.src = `${file}.${type}`;
  photo.srcset = `${file}.${type} 1x, ${file}@2x.${type} 2x`;
  photo.alt = link.dataset.alt || "Photo coming soon";
  months.forEach(m => { m.hidden = m.id !== id; });
  monthLinks.forEach(a => a.setAttribute("aria-current", a.dataset.month === id));
  document.body.dataset.shade = document.querySelector(`[data-month="${id}"]`).dataset.shade;
}

// Pressing a month starts its playlist from the first song
monthLinks.forEach(link => link.addEventListener("click", () => {
  showMonth(link.dataset.month);
  playTrack(document.querySelector("#" + link.dataset.month + " .track"));
}));

tracks.forEach(t => t.addEventListener("click", () => playTrack(t)));

// When a song ends, play the next one in the same month
player.addEventListener("ended", () => {
  const current = document.querySelector('.track[aria-pressed="true"]');
  const next = current?.closest("li").nextElementSibling;
  if (next) playTrack(next.querySelector(".track"));
});

showMonth("sep");
