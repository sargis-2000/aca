function findAverage(number = []) {
    const sum = number.reduce((acc, val) => {
        return acc + val
    }, 0)

    return sum / number.length
}

console.log(findAverage([10, 20, 30, 40, 50]))