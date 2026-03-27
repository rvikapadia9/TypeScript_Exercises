// Create a Company type that has a nested address object (with street, city, country). Access and update the city using both dot notation and bracket notation.


type company={
    name:string;
    address:{
        street:string;
        city:string;
        country:string;
    }
}

const company:company={
    name:"Ravi",
    address:{
        street:"123 Main St",
        city:"Ahmedabad",
        country:"India"
    }
}

console.log(company.address.city);
console.log(company.address["city"]);
export{company}