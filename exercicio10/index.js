const numberDisplay = document.getElementById("show-number");
const incrementButton = document.getElementById("increment-button");

let count = 0;

incrementButton.addEventListener("click", function () {
  count++;
  numberDisplay.textContent = count;
});
