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
 
// Menu cards
const menuGrid = document.querySelector("#menuGrid");
// price label for items
function priceLabel(price) {
  return "$" + price.toFixed(2);
}
// Build the menu cards
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${item.image}" class="card-img-top w-100" alt="${item.imageAlt}">
        <div class="card-body d-flex flex-column">
          <div class="card-meta">
            <span class="badge">${item.category}</span>
            <span class="card-price">${priceLabel(item.price)}</span>
          </div>
          <h3 class="card-title h5">${item.title}</h3>
          <p class="card-text">${item.description}</p>
          <div class="d-flex gap-2 mt-auto">
            <a class="btn-solid theme-primary" href="detail.html?id=${item.id}">Details</a>
            <button type="button" class="btn-outline theme-primary save-btn"
              data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}
 
if (menuGrid) {
  menuGrid.innerHTML = menuItems.map(cardHTML).join("");
}
 
// saved button and count
  const savedIds = [];
// count and update the saved
  menuGrid.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
  });
