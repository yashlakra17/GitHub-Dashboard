// Sidebar toggle
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.querySelector('.sidebar');

sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// Generate contribution graph
const graph = document.querySelector(".graph-grid");
for (let i = 0; i < 52 * 7; i++) {
  const cell = document.createElement("div");
  const rand = Math.random();
  if (rand > 0.85) cell.classList.add("high");
  else if (rand > 0.65) cell.classList.add("medium");
  else if (rand > 0.45) cell.classList.add("active");
  graph.appendChild(cell);
}
