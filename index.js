// === State ===
// We need three arrays to track numbers in each category:
// - bank: numbers the user has entered but not yet sorted
// - odds: numbers that have been sorted and are odd
// - evens: numbers that have been sorted and are even
let bank = [];
let odds = [];
let evens = [];

// === State Functions ===

// addNumber: takes a number and adds it to the bank array, then rerenders
function addNumber(n) {
  // push the number into the bank
  bank.push(n);
  // rerender so the UI reflects the new state
  render();
}

// sortOne: removes the first number from the bank and places it
// into either odds or evens depending on whether it's odd or even
function sortOne() {
  // only sort if there is at least one number in the bank
  if (bank.length === 0) return;
  // remove the first number from the bank
  const n = bank.shift();
  // check if it's odd or even using the modulo operator
  if (n % 2 === 0) {
    evens.push(n);
  } else {
    odds.push(n);
  }
  // rerender so the UI reflects the new state
  render();
}

// sortAll: sorts every number in the bank at once
// by calling sortOne repeatedly until the bank is empty
function sortAll() {
  // loop until the bank is empty
  while (bank.length > 0) {
    const n = bank.shift();
    if (n % 2 === 0) {
      evens.push(n);
    } else {
      odds.push(n);
    }
  }
  // only need to rerender once after all numbers are sorted
  render();
}

// === Components ===

// NumberForm: a form with a number input and an "Add number" button
// when submitted, it gets the value from the input and calls addNumber
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Enter a number
      <input name="number" type="number" />
    </label>
    <button>Add number</button>
  `;
  // listen for submit event, prevent page refresh,
  // get the value from the form, and call addNumber
  $form.addEventListener("submit", (event) => {
    event.preventDefault();
    const n = Number(new FormData($form).get("number"));
    if (!Number.isInteger(n)) {
      alert("Please enter a valid integer.");
      return;
    }
    addNumber(n);
    $form.reset();
  });
  return $form;
}

// NumberBank: displays all numbers currently in the bank
// also contains the "Sort 1" and "Sort All" buttons
function NumberBank() {
  const $section = document.createElement("section");
  $section.innerHTML = `
    <h2>Number Bank</h2>
    <button id="sort-one">Sort 1</button>
    <button id="sort-all">Sort All</button>
    <ul></ul>
  `;
  // add click listeners to the sort buttons
  // clicking them calls the sort functions which update state and rerender
  $section.querySelector("#sort-one").addEventListener("click", sortOne);
  $section.querySelector("#sort-all").addEventListener("click", sortAll);

  // map each number in bank to a list item and append to the ul
  const $ul = $section.querySelector("ul");
  const $items = bank.map((n) => {
    const $li = document.createElement("li");
    $li.textContent = n;
    return $li;
  });
  $ul.replaceChildren(...$items);

  return $section;
}

// NumberCategory: displays a list of numbers for a given category (odd or even)
// takes a label string and an array of numbers
function NumberCategory(label, numbers) {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>${label}</h2><ul></ul>`;

  // map each number to a list item
  const $ul = $section.querySelector("ul");
  const $items = numbers.map((n) => {
    const $li = document.createElement("li");
    $li.textContent = n;
    return $li;
  });
  $ul.replaceChildren(...$items);

  return $section;
}

// === Render ===
// render: builds the full UI and mounts it to #app
// called whenever state changes
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Odds and Evens</h1>
    <NumberForm></NumberForm>
    <NumberBank></NumberBank>
    <div id="categories"></div>
  `;
  // replace placeholder elements with actual components
  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("NumberBank").replaceWith(NumberBank());

  // put the two category sections side by side in a div
  const $categories = $app.querySelector("#categories");
  $categories.appendChild(NumberCategory("Odd", odds));
  $categories.appendChild(NumberCategory("Even", evens));
}

render();
