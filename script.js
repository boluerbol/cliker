let level = Number(localStorage.getItem("level")) || 1;
let xp = Number(localStorage.getItem("xp")) || 0;

const levelEl = document.getElementById("level");
const xpEl = document.getElementById("xp");
const xpNeededEl = document.getElementById("xpNeeded");
const button = document.getElementById("clickBtn");

function xpNeeded() {
  return Math.floor(100 * level * 1.2);
}

function xpPerClick() {
  return 10 + level * 2;
}

function updateUI() {
  levelEl.textContent = level;
  xpEl.textContent = xp;
  xpNeededEl.textContent = xpNeeded();
}

button.addEventListener("click", () => {
  xp += xpPerClick();

  if (xp >= xpNeeded()) {
    xp = xp - xpNeeded();
    level++;
  }

  localStorage.setItem("level", level);
  localStorage.setItem("xp", xp);

  updateUI();
});

updateUI();
