// Write a function mergeObjects that takes two objects of the same type and returns a new object that combines them, with the second object's values overriding the first on conflict.

function mergeObjects<T>(obj1: T, obj2: T): T {
    return { ...obj1, ...obj2 };
}
console.log(mergeObjects({ name: "Ravi", age: 20 }, { name: "Jane", age: 25 }));
export { mergeObjects }

//explanation:
// The mergeObjects() function takes two objects of the same type as arguments.
// It uses the spread syntax to create a new object that combines the two objects.
// The second object's values override the first object's values on conflict.
// The merged object is returned.