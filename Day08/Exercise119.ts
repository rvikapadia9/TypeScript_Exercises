// Create 3 objects of a class Car:

// brand
// price
// Print all details.
class Cars{
    brand:string;
    price:number;
    constructor(brand:string,price:number){
        this.brand=brand;
        this.price=price;
    }
    displayInfo():void{
        console.log(`Brand: ${this.brand}`);
        console.log(`Price: ${this.price}`);  
    }
}
const car1 = new Cars("Tata", 300000);
const car2 = new Cars("Hyundai", 400000);
const car3 = new Cars("Maruti", 500000);
car1.displayInfo();
car2.displayInfo();
car3.displayInfo();
export {};
