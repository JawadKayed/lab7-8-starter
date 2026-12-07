// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Alex";
const city = "Toronto";
let visits = 0;
visits++;
show(`${name} has visited ${city} ${visits} time.`);

// Task 2: Function and if (ticketLabel)
// Returns a ticket type based on a person's age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = ["CN Tower", "Casa Loma", "Toronto Islands", "Royal Ontario Museum", "Nathan Phillips Square"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Croissant", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 },
  { title: "Tea", category: "Drinks", price: 2 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
// Adds every item's price and returns the total.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total += item.price;
  }

  return total;
}

show(`Total: $${totalPrice(cafeItems)}`);
