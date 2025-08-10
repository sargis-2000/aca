function getEvenNumbers(num1, num2) {
    let res = ''

    for (let n = num1; n <= num2; n++) {
        if (n % 2 === 0) {
            res += res ? `, ${n}` : `${n}`
        }
    }

    return res || 'Such of numbers does not exists'
}

console.log(getEvenNumbers(19, 42))