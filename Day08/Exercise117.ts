// Readonly Property

// Create a class Employee:

// id should be readonly
// name normal property
// Try modifying id after object creation.

class Employee{
  readonly id:number;
  name:string;
  constructor(id:number,name:string){
    this.id=id;
    this.name=name;
  }
  displayInfo():void{
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
  }
}
const employee1 = new Employee(1,"John");
employee1.displayInfo();
employee1.name="Jane";
// employee1.id=2; //  Not allowed (readonly)
employee1.displayInfo();
export {};
