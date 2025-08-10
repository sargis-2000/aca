function generateFibonacci(max) {
    const sequense = [0, 1]

    while (true) {
        const next = sequense[sequense.length - 1] + sequense[sequense.length - 2]
        if (next > max) break
        sequense.push(next)
    }

    return sequense
}

console.log(generateFibonacci(20))