// Method Overloading (TypeScript Style)
// 10. Function Overloading

// Create method add():

// add(number, number)
// add(string, string)


class calculator {
    add(a: number, b: number): number;
    add(a: string, b: string): string;
    add(a: any, b: any): any {
        return a + b;
    }
}
const calc = new calculator();
console.log(calc.add(1, 2));
console.log(calc.add("Hello", "World"));
export {};
