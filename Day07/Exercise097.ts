// // 
// You have two type aliases: Person (name, age) and Employee (company, salary). Use an intersection type to create a StaffMember type and declare a valid object of that type.

type Person ={
    name:string;
    age:number;
}

type Employee ={
    company:string;
    salary:number;
}

type StaffMember = Person & Employee;

const staffMember: StaffMember = {
    name: "John",
    age: 20,
    company: "Google",
    salary: 1000
};

console.log(staffMember);
export { staffMember }