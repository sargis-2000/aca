function sumOfNumbers(numbers = []) {
    return numbers.reduce((acc, val) => {
        return acc + val
    }, 0)
}

console.log(sumOfNumbers([1, 2, 3, 4, 5]))