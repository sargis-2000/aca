function sortByObjects(arr = [], property) {
    return arr.sort((a, b) => {
        return a[property] - b[property]
    })
}

console.table(sortByObjects(
    [
        { name: "Alice", age: 25 },
        { name: "Bob", age: 30 },
        { name: "Charlie", age: 20 },
    ],

    'age'
))