// Task 5: Work with objects

// 1. Create an object with properties
let person = {
  name: "Clement Simeon PasserTech",
  age: 25,
  location: "Lagos",
};

// 2. Access and print specific property values
console.log("Name:", person.name);
console.log("Age:", person.age);
console.log("Location:", person.location);

// 3. Add or update properties using dot and bracket notation

// Add a new property using dot notation
person.occupation = "Web Developer";

// Update an existing property using dot notation
person.age = 26;

// Add a new property using bracket notation
person["hobby"] = "Photography";

// Update existing property using bracket notation
person["location"] = "Abuja";

// 4. Display the updated object
console.log("Updated Person Object:", person);
