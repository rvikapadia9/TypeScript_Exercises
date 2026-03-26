// Real-world Task

// You have:

// [
//   { name: "Ravi", age: 22 },
//   { name: "Amit", age: 17 },
//   { name: "Neha", age: 25 }
// ]

// Tasks:

// Return only users age > 18
// Convert names to uppercase
// Get total age using reduce

let users: { name: string; age: number }[] = [
    { name: "Ravi", age: 22 },
    { name: "Amit", age: 17 },
    { name: "Neha", age: 25 }
];

let filteredUsers = users.filter(user => user.age > 18);
console.log("filteredUsers", filteredUsers);

let uppercaseNames = users.map(user => user.name.toUpperCase());
console.log("uppercaseNames", uppercaseNames);

let totalAge = users.reduce((total, user) => total + user.age, 0);
console.log("totalAge", totalAge);

export { filteredUsers, uppercaseNames, totalAge }