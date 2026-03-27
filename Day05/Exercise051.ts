// Retry Function (Important for Automation)

// Write a function:

// Takes:
// a function
// retry count (number)
// Retry the function until success or retries finish
 
function retry(fn:()=>void,count:number):void{
    for(let i = 0; i < count; i++){
        fn();
    }
}

retry(()=>console.log("Hello"), 5);