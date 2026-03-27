// Array of Tuples

// Create an array of tuples:

// Each tuple: [name, marks]
// Print all student names

let students:[string,number][]=[
    ["Ravi",80],
    ["Jaimin",90],
    ["Dev",100]
];
for(let i=0;i<students.length;i++){
    console.log(students[i][0]);
    // console.log(students[i][1]);
}
export{students}