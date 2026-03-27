
// hardcombo
// Write a function formatCsv(csvRow: string): string[] that parses a CSV row into clean values — trimming whitespace from each field and converting to lowercase.

// formatCsv("  Alice , SHARMA , Engineer  ")
// // → ["alice", "sharma", "engineer"]

function formatCsv(csvRow: string): string[] {
    return csvRow.split(",").map(field => field.trim().toLowerCase());
}
console.log(formatCsv("  Alice , SHARMA , Engineer  "));
export{formatCsv}
//explanation:
// The split() method splits a string into an array of substrings.
// The map() method creates a new array with all elements that pass the test implemented by the provided function.
// The trim() method removes whitespace from both ends of a string.
// The toLowerCase() method converts a string to lowercase.