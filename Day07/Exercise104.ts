// Define a type Profile where name and email are required, but bio and avatarUrl are optional. Create two objects — one with all fields and one with only required fields.

type Profile = {
    name: string;
    email: string;
    bio?: string;
    avatarUrl?: string;
}

const profile1: Profile = {
    name: "ravi",
    email: "[EMAIL_ADDRESS]",
    bio: "Software Engineer",
    avatarUrl: "https://example.com/avatar.jpg"
}

const profile2: Profile = {
    name: "Jane",
    email: "[EMAIL_ADDRESS]"
}

console.log(profile1);
console.log(profile2);
export { profile1, profile2 }

//explanation:
// The Profile type is declared with four properties: name, email, bio, and avatarUrl.
// The name and email properties are required, while bio and avatarUrl are optional.
// The profile1 object has all four properties.
// The profile2 object has only the required properties.
// The objects are logged to the console.
