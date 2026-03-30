// . Protected Property

// Create class:

// protected value
// Access inside child class.

class Parent{
    protected value:number;
    constructor(value:number){
        this.value=value;
    }
}
class Child extends Parent{
    constructor(value:number){
        super(value);
    }
    displayValue():void{
        console.log(this.value);
    }
}
const child = new Child(10);
child.displayValue();
export {};
