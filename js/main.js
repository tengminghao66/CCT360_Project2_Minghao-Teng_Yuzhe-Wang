// dark mode and saved counter
const themeToggle = document.querySelector("#themeToggle");
const savedCount = document.querySelector("#savedCount");
const savedIds = [];

// Switch light and dark
themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeToggle.textContent = goDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", goDark);
});

// draw the menu cards & filter 
const menuGrid = document.querySelector("#menuGrid");

// Add price number
function priceLabel(price) {
  return "$" + price.toFixed(2);
}

// Build the menu card. A saved is shown as "Saved" 
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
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
            <button type="button" class="btn-outline theme-primary save-btn${isSaved ? " is-saved" : ""}"
              data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          </div>
        </div>
      </article>
    </div>`;
}

if (menuGrid) {
  const searchBox = document.querySelector("#searchBox");
  const count = document.querySelector("#count");
  let activeCategory = "All";
  let query = "";

  function renderMenu(list) {
    if (list.length === 0) {
      menuGrid.innerHTML = `<div class="col-12"><p>No items match your search.</p></div>`;
    } else {
      menuGrid.innerHTML = list.map(cardHTML).join("");
    }
    count.textContent = `Showing ${list.length} of ${menuItems.length} items`;
  }

  // Filter
  function update() {
    const shown = menuItems.filter(item =>
      (activeCategory === "All" || item.category === activeCategory) &&
      item.title.toLowerCase().includes(query)
    );
    renderMenu(shown);
  }

  update();

  // Category buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll(".filter-btn").forEach(b => {
        const isActive = b === btn;
        b.classList.toggle("btn-solid", isActive);
        b.classList.toggle("btn-outline", !isActive);
        b.setAttribute("aria-pressed", isActive);
      });
      update();
    });
  });

  // Search box
  searchBox.addEventListener("input", event => {
    query = event.target.value.trim().toLowerCase();
    update();
  });

  // Save buttons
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
}

// Detail page 
const itemTitle = document.querySelector("#itemTitle");

if (itemTitle) {
  const OPEN_HOUR = 8;
  const CLOSE_HOUR = 18;
  function getOpenStatus() {
    const hour = new Date().getHours();
    return hour >= OPEN_HOUR && hour < CLOSE_HOUR ? "Open now" : "Closed";
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = Number(params.get("id"));
  const item = menuItems.find(m => m.id === requestedId) || menuItems[0];

  document.title = `${item.title} | Campus Coffee Spot`;
  itemTitle.textContent = item.title;
  document.querySelector("#itemLead").textContent = item.description;
  const itemImage = document.querySelector("#itemImage");
  itemImage.src = item.image;
  itemImage.alt = item.imageAlt;
  document.querySelector("#itemDetails").textContent = item.details;
  document.querySelector("#factCategory").textContent = item.category;
  document.querySelector("#factPrice").textContent = priceLabel(item.price);
  document.querySelector("#factServing").textContent = item.serving;
  document.querySelector("#factStatus").textContent = getOpenStatus();

  // hide or show the paragraph.
  const moreText = document.querySelector("#moreText");
  const moreBtn = document.querySelector("#moreBtn");
  moreBtn.addEventListener("click", () => {
    const isHidden = moreText.classList.toggle("d-none");
    moreBtn.textContent = isHidden ? "Read more" : "Show less";
    moreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

//Contact page 
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  const message = document.querySelector("#message");
  const charCount = document.querySelector("#charCount");
  const confirmBox = document.querySelector("#confirmBox");
  message.addEventListener("input", () => {
    charCount.textContent = message.value.length;
  });

  function showError(input, text) {
    input.classList.add("is-invalid");
    document.querySelector(`#${input.id}Feedback`).textContent = text;
  }

  function clearError(input) {
    input.classList.remove("is-invalid");
    document.querySelector(`#${input.id}Feedback`).textContent = "";
  }

  function checkField(input) {
    clearError(input);
    if (input.validity.valueMissing) {
      showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
      return false;
    }
    if (input.validity.typeMismatch) {
      showError(input, "Enter a valid email address.");
      return false;
    }
    if (input.validity.tooShort) {
      showError(input, `Please write at least ${input.minLength} characters.`);
      return false;
    }
    return true;
  }

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let allGood = true;
    contactForm.querySelectorAll("[required]").forEach(field => {
      if (!checkField(field)) allGood = false;
    });
    if (!allGood) {
      contactForm.querySelector(".is-invalid").focus();
      return;
    }
    const firstName = document.querySelector("#firstName");
    confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
    confirmBox.classList.remove("d-none");
    contactForm.reset();
    charCount.textContent = 0;
  });

  contactForm.addEventListener("input", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });
}
