const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        // eval handles addition, subtraction, multiplication, and division
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}