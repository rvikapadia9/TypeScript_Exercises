// Write a function getProperty(obj: Record<string, any>, key: string) that safely returns a property's value using bracket notation, or "Not found" if it doesn't exist.

function getProperty(obj: Record<string, any>, key: string): string {
    return obj[key] || "Not found";
}
console.log(getProperty({ name: "John", age: 20 }, "name"));
export { getProperty }

//explanation:
// The getProperty() function takes an object and a key as arguments.
// It uses bracket notation to access the property with the given key.
// If the property exists, it returns its value.
// If the property does not exist, it returns "Not found".