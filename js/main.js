//Dark mode
const themeToggle = document.querySelector("#themeToggle");
const savedCount = document.querySelector("#savedCount");
 
//Switch between light and dark,
themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeToggle.textContent = goDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", goDark);
});
 