var dailyRate = 35;
var selectedDays = 0;

var dayButtons = document.querySelectorAll(".day-selector li");
var fullButton = document.getElementById("full");
var halfButton = document.getElementById("half");
var clearButton = document.getElementById("clear-button");
var costDisplay = document.getElementById("calculated-cost");

function handleDayClick(event) {
    var day = event.target;

    if (!day.classList.contains("clicked")) {
        day.classList.add("clicked");
        selectedDays++;
    } else {
        day.classList.remove("clicked");
        selectedDays--;
    }

    calculateTotal();
}

for (var i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener("click", handleDayClick);
}

clearButton.addEventListener("click", function () {
    for (var i = 0; i < dayButtons.length; i++) {
        dayButtons[i].classList.remove("clicked");
    }
    selectedDays = 0;
    costDisplay.innerHTML = 0;
});

halfButton.addEventListener("click", function () {
    dailyRate = 20;
    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");
    calculateTotal();
});

fullButton.addEventListener("click", function () {
    dailyRate = 35;
    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");
    calculateTotal();
});

function calculateTotal() {
    var total = selectedDays * dailyRate;
    costDisplay.innerHTML = total;
}
