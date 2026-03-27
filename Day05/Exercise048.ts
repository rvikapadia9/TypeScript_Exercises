// API-like Function

// Create a function:

// Takes a URL (string)
// Returns:
// {
//   status: number;
//   data: any;
// }

// (Mock data, no real API needed)

function api(url:string):{status:number,data:any}{
    return {
        status:200,
        data:{
            message:"Success"
        }
    }
}

console.log(api("https://jsonplaceholder.typicode.com/posts"));
export { api };