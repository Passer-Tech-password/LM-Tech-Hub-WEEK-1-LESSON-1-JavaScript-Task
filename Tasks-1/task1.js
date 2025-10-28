// Task 1: Create and manipulate strings

// 1. Create a variable and assign it a string value
let name = "Clement Simeon PasserTech";

// 2. Use string concatenation to create a new string that includes the name variable
let greeting = "Hello, my name is " + name + "!";

// 3. Use string methods to manipulate the string
let upperCaseName = name.toUpperCase(); // Converts to uppercase
let lowerCaseName = name.toLowerCase(); // Converts to lowercase
let slicedName = name.slice(0, 6); // Extracts a portion of the string

// Display the results
console.log(greeting);
console.log("Uppercase:", upperCaseName);
console.log("Lowercase:", lowerCaseName);
console.log("Sliced:", slicedName);
