// Task 7: Practice type checking and comparison

// 1. Use typeof to check the type of variables
let name = "PasserTech";
let age = 25;
let isStudent = false;

console.log("Type of name:", typeof name);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);

// 2. Compare two values using == and ===
let value1 = "10"; // string
let value2 = 10; // number

console.log("Using == :", value1 == value2); // true (only compares values)
console.log("Using === :", value1 === value2); // false (compares values + types)

// 3. Understanding truthy and falsy values
let truthyValue = "Hello"; // non-empty string → truthy
let falsyValue = 0; // zero → falsy

if (truthyValue) {
  console.log("Truthy value condition passed ✅");
}

if (!falsyValue) {
  console.log("Falsy value condition passed ❌");
}
