// . Overload with Different Types

// Create method format():

// number → returns string
// string → returns uppercase

class format{
    format(a:number):string;
    format(a:string):string;
    format(a:any):any{
        if(typeof a === "number"){
            return a.toString();
        }
        else if(typeof a === "string"){
            return a.toUpperCase();
        }
    }
}
const format1 = new format();
console.log(format1.format(1));
console.log(format1.format("hello"));
export {};
