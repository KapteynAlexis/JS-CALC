const number1 = document.getElementById("num1");
const number2 = document.getElementById("num2");
const operation = document.getElementById("operation");
const form = document.querySelector("form");
const resultDisplay = document.querySelector("#result span");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  const num1 = parseFloat(number1.value);
  const num2 = parseFloat(number2.value);
  const op = operation.value;

  if (isNaN(num1) || isNaN(num2) || op === "") {
    resultDisplay.textContent = "❌ Please fill all fields!";
    return;
  }

  let result;

  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "❌ Cannot divide by zero!";
      break;
  }

  resultDisplay.textContent = result;
});
