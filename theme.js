// AI disclosure: drafted with Claude (AI)
// Light/dark switch, used on every page
const themeButton = document.querySelector("#theme");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);   // swaps the CSS colors
  themeButton.setAttribute("aria-pressed", dark);
}

themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try { sessionStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
});

// Light by default; a dark choice lasts only for this visit
try { setTheme(sessionStorage.getItem("theme") === "dark"); } catch (e) {}
