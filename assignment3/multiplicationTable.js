const userNumber = parseInt(prompt("Enter a number to generate its multiplication table:"));

if (isNaN(userNumber)) {
    alert("Invalid input. Please enter a valid number.");
} else {
    for (let i = 1; i <= 10; i++) {
        const product = userNumber * i;
        if (product % 5 === 0) {
            continue;
        }
        console.log(`${userNumber} x ${i} = ${product}`);
    }
}
