// Create a Product type. Write a function formatProductTag(p: Product): string that generates a display-ready tag using string methods.

// formatProductTag({ name: "  laptop PRO  ", price: 75000, stock: 0 })
// // → "LAPTOP PRO — ₹75,000 [OUT OF STOCK]"

type Product = {
    name: string;
    price: number;
    stock: number;
}

function formatProductTag(p: Product): string {
    const name = p.name.trim().toUpperCase();
    const price = p.price.toLocaleString("en-IN", { style: "currency", currency: "INR" });
    const stock = p.stock === 0 ? "[OUT OF STOCK]" : "[IN STOCK]";
    return `${name} — ${price} ${stock}`;
}
console.log(formatProductTag({ name: "  laptop PRO  ", price: 75000, stock: 2 }));
export { formatProductTag }
//explanation:
// The formatProductTag() function takes a Product object as an argument and returns a formatted string.
// The name property is trimmed and converted to uppercase.
// The price property is formatted as currency.
// The stock property is checked and the appropriate string is returned.
// The formatted string is returned.
