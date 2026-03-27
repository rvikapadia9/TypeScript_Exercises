// Define a Rectangle type with width and height. Write two functions: area(r: Rectangle): number and perimeter(r: Rectangle): number.

type Rectangle = {
    width: number;
    height: number;
}

function area(r: Rectangle): number {
    return r.width * r.height;
}

function perimeter(r: Rectangle): number {
    return 2 * (r.width + r.height);
}

console.log(area({ width: 10, height: 20 }));
console.log(perimeter({ width: 10, height: 20 }));
export { area, perimeter }

//explanation:
// The area() function calculates the area of a rectangle.
// The perimeter() function calculates the perimeter of a rectangle.
// The area() and perimeter() functions are logged to the console.
