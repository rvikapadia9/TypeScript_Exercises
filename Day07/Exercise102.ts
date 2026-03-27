// Declare a userProfile object with username, email, and isActive. Update the email and toggle isActive to false. Log the object before and after.

const userProfile = {
    username: "Ravi",
    email: "[EMAIL_ADDRESS]",
    isActive: true
}

console.log(userProfile);

userProfile.email = "rvkapadia@gmail.com";
userProfile.isActive = false;

console.log(userProfile);
export { userProfile }

//explanation:
// The userProfile object is declared with three properties: username, email, and isActive.
// The email property is updated to a new value.
// The isActive property is toggled from true to false.
// The object is logged before and after the updates.
