function isPalindrome(str = '') {
    const newStr = str
        .toLowerCase()
        .split('')
        .filter(char => char !== ' ' && char !== ',')
        .join('')

    return newStr === newStr.split('').reverse().join('')
}

console.log(isPalindrome('A man, a plan, a canal, Panama'))