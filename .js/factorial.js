// midterm/js/factorial.js

function calculatePower() {
  const inputEl = document.getElementById("inputNumber");
  const outputEl = document.getElementById("output");
  const raw = inputEl.value;

  if (raw === "") {
    outputEl.textContent = "Please enter a number.";
    return;
  }

  // parse and validate integer
  const n = Number(raw);

  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
    outputEl.textContent = "Please enter a non-negative integer.";
    return;
  }

  // limit to a sensible maximum to avoid freezing page (you can adjust)
  const MAX_N = 5000; // BigInt can handle large values but UI and time may suffer
  if (n > MAX_N) {
    outputEl.textContent = `Please enter a number ≤ ${MAX_N}.`;
    return;
  }

  // compute factorial using BigInt to avoid overflow
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i;
  }

  outputEl.textContent = `${n}! = ${result.toString()}`;
}
