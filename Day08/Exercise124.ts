// Create a class MathUtil:

// static method add(a, b)
// static method square(n)

class MathUtil{
    static add(a:number,b:number):number{
        return a+b;
    }
    static square(n:number):number{
        return n*n;
    }
}
console.log(MathUtil.add(1,2));
console.log(MathUtil.square(2));

//explain:
//static method is a method that is shared by all objects of the class.
//when an object is created, the static method is not created, but it is shared by all objects of the class.
//static methods are declared using the static keyword.
//static methods are initialized when the class is loaded.
//static methods can be accessed using the class name or the object name.
//static methods are not inherited by subclasses.
//static methods are not overridden by subclasses.
//static methods are not specific to any object, but belong to the class itself.
//therefore, all objects of the class share the same static method.
export {};
