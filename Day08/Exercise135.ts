// Full OOP Challenge (🔥 SDET Level)

// Create:

// Parent Class: User

// name
// login()

// Child Class: Admin

// override login()
// add method deleteUser()

// Use:

// constructor
// super
// access modifiers


class user{
  name:string;
  constructor(name:string){
    this.name=name;
  }
  login():void{
    console.log(`${this.name} is logging in`);
  }
}
class admin extends user{
  constructor(name:string){
    super(name);
  }
  override login():void{
    console.log(`${this.name} is logging in as admin`);
  }
  deleteUser():void{
    console.log(`${this.name} is deleting user`);
  }
}
const user1 = new user("John");
const admin1 = new admin("Jane");
user1.login();
admin1.login();
admin1.deleteUser();
export {}
