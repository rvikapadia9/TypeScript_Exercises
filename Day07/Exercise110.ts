// Given an array of Product objects (with name, price, category), write a function groupByCategory that returns an object where each key is a category and the value is an array of matching products.

type Product={
    name:string
    price:number
    category:string
}

function groupByCategory(products:Product[]):Record<string,Product[]>{
    const result:Record<string,Product[]>={}
    for(const product of products){
        if(!result[product.category]){
            result[product.category]=[]
        }
        result[product.category].push(product)
    }
    return result
}

const sampleProducts: Product[] = [
    { name: "Laptop", price: 1000, category: "Electronics" },
    { name: "Shirt", price: 20, category: "Clothing" },
    { name: "Phone", price: 500, category: "Electronics" }
];

console.log(groupByCategory(sampleProducts));
export{groupByCategory}
//explanation:
// The groupByCategory() function takes an array of Product objects as an argument and returns an object where each key is a category and the value is an array of matching products.
// The result object is initialized as an empty object.
// The function iterates over the products array and adds each product to the result object based on its category.
// The result object is returned.