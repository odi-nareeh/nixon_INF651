//Variables and data types

let personName = "Alex Smith";
let personAge = 25;
let isStudent = true;

console.log('The value of personName is: ${personName} and its type is: ${typeof personName}');
console.log('The value of personAge is: ${personAge} and its type is: ${typeof personAge}');
console.log('The value of isStudent is: ${isStudent} and its type is: ${typeof isStudent}');

//Basic Arithmetic Operations

let num1 = 100;
let num2 = 25;

let sum = num1 + num2;
let difference = num1 - num2;
let product = num1 * num2;
let quotient = num1 / num2;

console.log('Addition: ${num1} + ${num2} = ${sum}');
console.log('Subtraction: ${num1} - ${num2} = ${difference}');
console.log('Multiplication: ${num1} * ${num2} = ${product}');
console.log('Division: ${num1} / ${num2} = ${quotient}');

//Working with Strings
let mySentence = "Hello, this is a JavaScript assignment.";
let sentenceLength = mySentence.length;
let firstCharacter = mySentence[0];
let lastCharacter = mySentence[sentenceLength - 1];

console.log('The sentence is: "${mySentence}"');
console.log('The length of the sentence is: ${sentenceLength}');
console.log('The first character is: "${firstCharacter}"');
console.log('The last character is: "${lastCharacter}"');

//Math Object

let negativeNumber = -81;

let absoluteValue = Math.abs(negativeNumber);
let squareRoot = Math.sqrt(absoluteValue);
let squaredNumber = Math.pow(negativeNumber, 2);

console.log('The original number is: ${negativeNumber}');
console.log('The square root of its absolute value is: ${squareRoot}');
console.log('The number squared is: ${squaredNumber}');
console.log('The absolute value of the number is: ${absoluteValue}');

// Boolean Logic and Comparison Operators

let value1 = 50;
let value2 = 75;
console.log('${value1} is greater than ${value2}: ${value1 > value2}');
console.log('${value1} is less than ${value2}: ${value1 < value2}');
console.log('${value1} is equal to ${value2}: ${value1 === value2}');

// Logical Operators

let isRaining = true;
let isCold = false;

console.log('Is it raining AND cold? ${isRaining && isCold}');
console.log('Is it raining OR cold? ${isRaining || isCold}');
console.log('Is it NOT raining? ${!isRaining}');

// Using Template Literals

let firstName = "Jane";
let lastName = "Doe";
let greeting = 'Hello, my name is ${firstName} ${lastName}. Welcome to the course!';
console.log(greeting);
