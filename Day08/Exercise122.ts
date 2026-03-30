// Constructor with Optional Param

// Create class Book:

// title
// author
// year (optional)

class book{
  title : string;
  author:string;
  year?:number;
  constructor(title:string,author:string,year?:number){
    this.title=title;
    this.author=author;
    this.year=year;
  }
  displayInfo():void{
    console.log(`Title: ${this.title}`);
    console.log(`Author: ${this.author}`);
    console.log(`Year: ${this.year}`);
  }
}
const book1 = new book("The Great Gatsby", "F. Scott Fitzgerald",1925);
book1.displayInfo();
export {};
