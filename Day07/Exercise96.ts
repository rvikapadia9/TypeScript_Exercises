// Create a type alias called Book with properties title, author, year, and pages. Declare two Book objects and log them.

type book = {
    title: string;
    author: string;
    year: number;
    pages: number;
}

const book1: book = {
    title: "Book 1",
    author: "Author 1",
    year: 2022,
    pages: 100
};

const book2: book = {
    title: "Book 2",
    author: "Author 2",
    year: 2023,
    pages: 200
};

console.log(book1);
console.log(book2);
export { book1, book2 }