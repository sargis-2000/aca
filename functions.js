// Task 1 Write a function that calculates sum, difference, multiplication and division between given elements depending on passed operation symbol.

// function getAnswer(num, num2, symbol) {
//     if (symbol === '+') {
//         return num + num2
//     } else if (symbol === '-') {
//         return num - num2
//     } else if (symbol === '*') {
//         return num * num2
//     } else if (symbol === '/') {
//         return num * num2
//     }
// }

// console.log(getAnswer(3, 5, '*'))

// Task 3 Write a function to compute a new string from the given one by moving the first char to come after the next two chars, so "abc" yields "bca".Repeat this process for each subsequent group of 3 chars.Ignore any group of fewer than 3 chars at the end.

// function computeString(string = '') {
//     const arr = string.split('')

//     const a = arr[0]
//     const b = arr[1]
//     const c = arr[2]

//     arr[0] = b
//     arr[1] = c
//     arr[2] = a

//     return arr.join('')
// }

// console.log(computeString('dfgjkloyp'))

// Task 4 Write a function that accepts a string(a sentence) as a parameter and finds the longest word within the string. If there are several words which are the longest ones, print the last word(words can be separated by space, comma or hyphen).

// function getLongestWord(string = '') {
//     const arr = string.split(' ')
//     let longest = ''

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].length > longest.length) {
//             longest = arr[i]
//         }
//     }

//     return longest
// }

// console.log(getLongestWord('A revolution without dancing is a revolution not worth having.'))