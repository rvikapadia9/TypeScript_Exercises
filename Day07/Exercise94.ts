// Create a variable product using the general object type that holds a product's name and price. Try to access product.name — what TypeScript error do you get, and why?

let product: object = { name: "Laptop", price: 1000 };
console.log(product.name);

// explanation:
// The error occurs because the type 'object' does not have a property 'name'.
// To fix this, we can use the interface type or the specific type of the object.
