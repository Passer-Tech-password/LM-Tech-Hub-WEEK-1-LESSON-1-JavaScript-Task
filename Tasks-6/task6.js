// Task 6: Convert between data types

// 1. Convert a string to a number
let stringNumber = "42";
let convertedInt = parseInt(stringNumber); // Convert to integer
let convertedFloat = parseFloat("42.56"); // Convert to floating-point number

console.log("Original string:", stringNumber);
console.log("Converted to integer:", convertedInt);
console.log("Converted to float:", convertedFloat);

// 2. Convert a number to a string
let num = 100;
let numToString1 = num.toString(); // Using toString() method
let numToString2 = num + ""; // Using string concatenation

console.log("Number converted using toString():", numToString1);
console.log("Number converted using concatenation:", numToString2);

// 3. Convert a string to an array
let sentence = "JavaScript is fun to learn";
let wordsArray = sentence.split(" "); // Split by space into an array

console.log("Original string:", sentence);
console.log("Converted to array:", wordsArray);
