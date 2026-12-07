// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// AI assistance: GitHub Copilot helped implement and audit the JavaScript parts.

// PART B: CHANGE THE PAGE
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Specials";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Toggles the welcome note and keeps its button state in sync.
function toggleNote() {
  const noteIsHidden = note.classList.toggle("d-none");

  noteBtn.textContent = noteIsHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!noteIsHidden));
}

noteBtn.addEventListener("click", toggleNote);

const htmlElement = document.querySelector("html");
const themeBtn = document.querySelector("#themeBtn");

// Toggles the page theme and updates the button's accessible state.
function toggleTheme() {
  const darkModeIsActive = htmlElement.dataset.bsTheme === "dark";

  htmlElement.dataset.bsTheme = darkModeIsActive ? "light" : "dark";
  themeBtn.textContent = darkModeIsActive ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-pressed", String(!darkModeIsActive));
}

themeBtn.addEventListener("click", toggleTheme);

// PART C: CARDS FROM THE ARRAY

// Returns the display label for an item's price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }

  if (price < 5) {
    return "Under $5";
  }

  return `$${price}`;
}

// Builds the HTML for one responsive menu card.
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <article class="card h-100">
        <div class="card-body">
          <h2 class="h5 card-title">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-primary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </article>
    </div>
  `;
}

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

tourList.innerHTML = items.map(cardHTML).join("");

// Updates the visible saved count and its live status message.
function updateSavedCount() {
  const savedButtons = tourList.querySelectorAll(".save-btn[aria-pressed='true']");
  const numberSaved = savedButtons.length;

  savedCount.textContent = String(numberSaved);
  count.textContent = `${numberSaved} item${numberSaved === 1 ? "" : "s"} saved`;
}

// Handles save-button clicks through the tour-list listener.
function handleSaveClick(event) {
  const saveBtn = event.target.closest(".save-btn");

  if (!saveBtn) {
    return;
  }

  const card = saveBtn.closest(".card");
  const isSaved = card.classList.toggle("is-saved");

  saveBtn.textContent = isSaved ? "Saved" : "Save";
  saveBtn.setAttribute("aria-pressed", isSaved ? "true" : "false");
  updateSavedCount();
}

tourList.addEventListener("click", handleSaveClick);

updateSavedCount();

