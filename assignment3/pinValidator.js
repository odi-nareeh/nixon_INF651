const correctPin = "1234";
let userPin;

do {
    userPin = prompt("Please enter your 4-digit PIN:");
    if (userPin !== correctPin) {
        alert("Incorrect PIN. Please try again.");
    }
} while (userPin !== correctPin);

alert("Correct PIN entered. Access granted!");
