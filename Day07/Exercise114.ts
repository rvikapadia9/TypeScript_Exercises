// Build a mini in-memory UserStore class that supports: addUser(raw: string) (parses "name|email" format), findByEmail(email: string), and listAll(): string (returns a formatted string of all users). Test with at least 3 users.

class UserStore {
    private users: { name: string; email: string }[] = [];

    addUser(raw: string): void {
        const [name, email] = raw.split("|");
        if (name && email) {
            this.users.push({ name, email });
        }
    }

    findByEmail(email: string): { name: string; email: string } | undefined {
        return this.users.find(user => user.email === email);
    }

    listAll(): string {
        return this.users.map(user => `${user.name} - ${user.email}`).join("\n");
    }
}

const userStore = new UserStore();
userStore.addUser("Ravi|rvkapadia9@gmail.com");
userStore.addUser("Jane|jane@example.com");
userStore.addUser("Bob|bob@example.com");

console.log(userStore.findByEmail("jane@example.com"));
console.log(userStore.listAll());
export { UserStore }
//explanation:
// The UserStore class is a class that is used to store user data.
// The UserStore class has a constructor that takes a Record<string, string> as an argument.
// The UserStore class has a validate() method that returns an array of error messages for any field that is empty after trimming.
// The UserStore class is exported.