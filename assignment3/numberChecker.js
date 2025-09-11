const userNumber = parseFloat(prompt("Enter a number:"));

if (isNaN(userNumber)) {
    alert("Invalid input. Please enter a valid number.");
} else if (userNumber > 0) {
    alert("The number is positive.");
} else if (userNumber < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}
