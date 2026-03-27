// Given an object config and a variable key, use bracket notation to dynamically read the value for that key. Why can't you use dot notation here?

const config = {
    theme: "dark",
    fontSize: 14,
    showGrid: true
}

const key = "fontSize";

console.log(config[key]);
export { config, key }

//explanation:
// We use bracket notation because the key is stored in a variable, and bracket notation allows dynamic property access.