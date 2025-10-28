// Task 4: Create and manipulate arrays

// 1. Create an array with a list of numbers
let numbers = [10, 20, 30, 40, 50];

// 2. Access and print a specific element in the array
console.log("Original Array:", numbers);
console.log("The 3rd element is:", numbers[2]); // index starts at 0

// 3. Use array methods to add or remove elements

// Add an element to the end of the array
numbers.push(60);
console.log("After push(60):", numbers);

// Remove the last element from the array
numbers.pop();
console.log("After pop():", numbers);

// Remove the first element from the array
numbers.shift();
console.log("After shift():", numbers);

// Add an element to the beginning of the array
numbers.unshift(5);
console.log("After unshift(5):", numbers);
