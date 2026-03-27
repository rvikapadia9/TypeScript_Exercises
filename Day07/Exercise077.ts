// `Write a function normalizeEmail(email: string): string that converts any email address to lowercase to ensure consistent storage.

// normalizeEmail("User.Name@Gmail.COM")
// // → "user.name@gmail.com"`

function normalizeEmail(email: string): string {
    return email.toLowerCase();
}
console.log(normalizeEmail("RVR@GMAIL.COM"));
export{normalizeEmail}

//explanation:
// The toLowerCase() method converts a string to lowercase.
// It returns a new string with all characters converted to lowercase.