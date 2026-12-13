const numberDisplay = document.getElementById("number");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

function updateDisplay() {
    numberDisplay.textContent = count;

    if (count > 0) {
        numberDisplay.style.color = "green";
    } else if (count < 0) {
        numberDisplay.style.color = "red";
    } else {
        numberDisplay.style.color = "black";
    }
}

increaseBtn.addEventListener("click", function () {
    count++;
    updateDisplay();
});

decreaseBtn.addEventListener("click", function () {
    count--;
    updateDisplay();
});

resetBtn.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});
