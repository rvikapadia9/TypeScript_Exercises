// Static Variable

// Create a class Counter:

// static count variable
// Increment count when object is created.

class counter{
  static count:number=10210;
  constructor(){
    counter.count++;
  }
  displayInfo():void{
    console.log(`Count: ${counter.count}`);
  }
}
const counter1 = new counter();
counter1.displayInfo();
//output: Count: 10211

//explanation:
//static variable is a variable that is shared by all objects of the class.
//when an object is created, the static variable is incremented by 1.
//in this case, the static variable is initialized to 10210 and incremented by 1 when the object is created, so the output is 10211.
//the static variable is not specific to any object, but belongs to the class itself.
//therefore, all objects of the class share the same static variable.
//static variables are declared using the static keyword.
//static variables are initialized when the class is loaded.
//static variables can be accessed using the class name or the object name.
//static variables are not inherited by subclasses.
//static variables are not overridden by subclasses.
//static variables are not specific to any object, but belong to the class itself.
//therefore, all objects of the class share the same static variable.
export {};
