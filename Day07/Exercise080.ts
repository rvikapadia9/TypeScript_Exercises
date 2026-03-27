// Given a URL "https://www.example.com/home", use substring() to extract just "example.com".

let url:string = "https://www.example.com/home";
console.log(url.substring(url.indexOf("example.com"), url.indexOf(".com") + 4));        

//explanation:
// The substring() method extracts characters from a string between two specified indices.
// The indexOf() method returns the index of the first occurrence of the specified value.