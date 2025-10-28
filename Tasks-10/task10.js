// Task 10: Practice console logging and debugging

// 1. Use console.log() to print values
let name = "Clement Simeon PasserTech";
let age = 25;
let course = "JavaScript";

console.log("Student Name:", name);
console.log("Age:", age);
console.log("Course:", course);

// 2. Use console.warn() to display a warning
if (age < 18) {
  console.warn("Warning: Student is under 18!");
} else {
  console.log("Student is an adult.");
}

// 3. Use console.error() to display an error message
let score = -10;
if (score < 0 || score > 100) {
  console.error("Error: Invalid score value!");
} else {
  console.log("Score is valid:", score);
}

// 4. Debugging Example
console.log("Debug Info →", { name, age, course, score });
