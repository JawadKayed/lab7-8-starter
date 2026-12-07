// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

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
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

