// Start with an empty object typed as Record<string, string | number>. Dynamically add three properties to it using a loop over a keys array and a values array.

const keys = ["name", "age", "city"];
const values = ["Ravi", 20, "ahmedabad"];

const obj: Record<string, string | number> = {};

for (let i = 0; i < keys.length; i++) {
    obj[keys[i]] = values[i];
}

console.log(obj);
export { obj }

//explanation:
// The obj object is declared with three properties: name, age, and city.
// The name property is updated to a new value.
// The age property is toggled from true to false.
// The object is logged before and after the updates.