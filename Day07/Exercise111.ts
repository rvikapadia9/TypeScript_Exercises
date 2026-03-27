// Define a Contact type. Write a function parseContact(raw: string): Contact that parses a raw comma-separated string into a structured object.


type Contact = {
    name: string;
    email: string;
    phone: string;
}

function parseContact(raw: string): Contact {
    const [name, email, phone] = raw.split(",");
    return { name, email, phone };
}
console.log(parseContact("Ravi, [EMAIL_ADDRESS], 1234567890"));
export { parseContact }

//explanation:
// The parseContact() function takes a raw string as an argument and returns a Contact object.
// The raw string is split into an array of substrings using the split() method.
// The first substring is assigned to the name property.
// The second substring is assigned to the email property.
// The third substring is assigned to the phone property.
// The Contact object is returned.