const toggle = document.getElementById("toggle");
const body = document.body;

toggle.addEventListener("change", (e) => {
  document.body.classList.toggle("dark-mode", e.target.checked);
});
