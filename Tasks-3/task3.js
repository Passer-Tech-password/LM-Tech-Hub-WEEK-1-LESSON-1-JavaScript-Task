// Task 3: Work with booleans and logical operators

// 1. Create boolean variables
let isTrue = true;
let isFalse = false;

// 2. Use logical operators to combine and manipulate boolean values
let andResult = isTrue && isFalse; // AND: true only if both are true
let orResult = isTrue || isFalse; // OR: true if at least one is true
let notResult = !isTrue; // NOT: reverses the boolean value

// 3. Display results of logical operations
console.log("AND Result:", andResult);
console.log("OR Result:", orResult);
console.log("NOT Result:", notResult);

// 4. Use if statements to perform actions based on boolean values
if (isTrue && !isFalse) {
  console.log("Condition 1: Both conditions are logically correct.");
}

if (orResult) {
  console.log("Condition 2: At least one value is true.");
}

if (!isFalse) {
  console.log("Condition 3: The negation of isFalse is true.");
}
