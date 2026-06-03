const display = document.querySelector(".display");
const expressionEl = document.querySelector(".expression");
const buttons = document.querySelectorAll(".buttons button");
const modeBtn = document.querySelector(".mode-toggle");
const calculator = document.querySelector(".calculator");

let current = "";
let previous = "";
let operator = "";

/* BUTTON LOGIC */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.textContent;

    if (val === "Clr") {
      current = previous = operator = "";
      display.value = "0";
      expressionEl.textContent = "0";
      return;
    }

    if (val === "Del") {
      current = current.slice(0, -1);
      display.value = current || "0";
      return;
    }

    if (["+", "-", "*", "/", "%"].includes(val)) {
      operator = val;
      previous = current;
      current = "";
      expressionEl.textContent = `${previous} ${operator}`;
      return;
    }

    if (val === "=") {
      if (previous && operator && current) {
        expressionEl.textContent = `${previous} ${operator} ${current}`;
        current = eval(`${previous}${operator}${current}`).toString();
        display.value = current;
        previous = operator = "";
      }
      return;
    }

    current += val;
    display.value = current;
  });
});

/* MODE TOGGLE */
modeBtn.addEventListener("click", () => {
  calculator.classList.toggle("light");
  calculator.classList.toggle("dark");

  modeBtn.textContent =
    calculator.classList.contains("dark") ? "🌙" : "☀️";
});
