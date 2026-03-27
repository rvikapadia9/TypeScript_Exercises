// Create a Car class with properties brand, model, and year, a constructor, and a method getInfo(): string. Instantiate two car objects.

// // Expected:
// const car1 = new Car("Toyota", "Camry", 2023)
// car1.getInfo() // → "Toyota Camry (2023)"

class car{
    brand:string;
    model:string;
    year:number;

    constructor(brand:string,model:string,year:number){
        this.brand=brand;
        this.model=model;
        this.year=year;
    }

    getInfo():string{
        return `${this.brand} ${this.model} (${this.year})`;
    }
}

const car1 = new car("Toyota", "Camry", 2023)
console.log(car1.getInfo())
export { car1 }