

// Create a class Product:

// name (required)
// price (required)
// description (optional)\
class Product{
    name:string;
    price:number;
    description?:string;
    constructor(name:string,price:number,description?:string){
        this.name=name;
        this.price=price;
        this.description=description;
    }
    displayInfo():void{
        console.log(`Name: ${this.name}`);
        console.log(`Price: ${this.price}`);
        if (this.description !== undefined){
            console.log(`Description: ${this.description}`);
        }
    }
}
const product1 = new Product("Ravi", 30);
product1.displayInfo();
export {};
