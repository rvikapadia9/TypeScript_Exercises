/*function addnumbers(...num:number[]):number{
    let i;
    let sum:number=0;
    for(i=0;i<num.length;i++){
        sum+=num[i];
        console.log("sum of numbers",sum);
    }
    return sum;
    console.log("Final sum  of numbers",sum);
}

addnumbers(1,2,3,4,5);
export { addnumbers };  */
/*

function findelements(...elements:(number|string)[]):void{
    let i;
    for(i=0;i<elements.length;i++){
        console.log("elements",elements[i]);
    }
}

findelements(1,2,3,4,5,"hello","world");
findelements(1,2,3,4,5,6);
findelements("hello","world");
export { findelements };*/

/*
function displaydetails(id:number,name:string,mailid?:string):void
{
    console.log("id",id);
    console.log("name",name);
    if(mailid!=undefined){
    console.log("mailid",mailid);
    }
}
displaydetails(1,"ravi");
export { displaydetails };*/
// 6.Named function with default parameters

/*
function calculatediscount(price:number,rate:number=0.5):void{
    let discount:number=price*rate;
    console.log("discount amount is",discount);
}
calculatediscount(1000);
export{calculatediscount}*/

/*
let msg=function():string{
    return "hello world";
}
console.log(msg());
export{msg}

let multiply = function(a:number,b:number):number{
    return a*b;
}
console.log(multiply(10,20));
export{multiply}


let add=(a:number,b:number)=>{
    return a+b;
}
console.log(add(10,20));
export{add}*/
/*


let  add=(a:number,b:number):number=> a+b;
let  multiply=(a:number,b:number):number=> a*b;
let  substract=(a:number,b:number):number=> a-b;
let  divide=(a:number,b:number):number=> a/b;
console.log(add(10,20));
console.log(multiply(10,20));
console.log(substract(10,20));
console.log(divide(10,20));
export{add,multiply,substract,divide}

let calculatediscount=(price:number,rate:number=0.5):number=> price*rate;
console.log(calculatediscount(1000));
export{calculatediscount}*/
//callback function 

/*
function greet(name:string,smg:(message:string)=>void):void{
    smg("hello "+name);
}
greet("ravi",function(message:string):void{
    console.log(message);
})
export{greet}


function displayresult(result:number):void{
    console.log("result is",result);
}
function add(a:number,b:number,callback:(result:number)=>void):void{
    let result=a+b;
    callback(result);
}
add(10,20,displayresult);
export{add,displayresult}


//Example of function overloading
function getinfo(id:number):string;
function getinfo(id:string):string;

function getinfo(param:number|string):string{
    if(typeof param=="number"){
        return "id is "+param;
    }
    else{
        return "name is "+param;
    }
}
console.log(getinfo(1));
console.log(getinfo("ravi"));
export{getinfo}


function add(a:number,b:number):number;
function add(a:number,b:number,c:number):number;

function add(a:number,b:number,c?:number):number{
    if(c===undefined){
        return a+b;
    }
    else{
        return a+b+c;
    }
}
console.log(add(1,2));
console.log(add(1,2,3));
export{add}

function processinput(str:string):string;
function processinput(num:number):number;

function processinput(param:string|number):string|number{
    if(typeof param=="string"){
        return param.toUpperCase();
    }
    else{
        return param*2;
    }
}
console.log(processinput("hello"));
console.log(processinput(10));
export{processinput} */