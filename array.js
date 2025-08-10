// Task 2 Given mixed array of numbers, strings, booleans, nulls and undefineds.Filter array and get all the numbers in a separate array.Arrange them such as from the beginning are the odds and from the ending the evens.

// const arr = [8, 0, 1, 'hey', 12, 5, true, '2', null, 7, 3]
// let newArr = []

// const filArr = arr.filter(item => typeof item === 'number')

// const odds = filArr.filter(item => item % 2 !== 0)
// const evens = filArr.filter(item => item % 2 === 0)

// newArr = newArr.concat(odds).concat(evens)

// console.log(newArr)

// Task 3 Given an array of strings and numbers.Print the number of integers and the number of strings in the array.

// const arr = [1, '10', 'hi', 2, 3]

// const numbers = arr.filter(item => typeof item === 'number')
// const strings = arr.filter(item => typeof item === 'string')

// console.log('numbers:', numbers.length)
// console.log('strings:', strings.length)

// Task 4 Given an array of strings.Find the strings with maximum and minimum lengths in array.Print the sum of their lengths.

// const strings = ['anymor', 'raven', 'me', 'communicate']

// let minLength = strings[0].length;
// let maxLength = strings[0].length;

// for (let i = 0; i < strings.length; i++) {
//     const len = strings[i].length

//     if (len < minLength) {
//         minLength = len
//     } else if (len > maxLength) {
//         maxLength = len
//     }
// }

// console.log(minLength + maxLength)

// Task 6 Given a sentence as a string.Split it according to space and comma and create an array consisting of the words of the array.The last word should not contain the last.or!.

// const string = 'May the Force be with you.'
// const splitedTxt = string.split(' ')
// const lastWord = splitedTxt.length - 1

// if (splitedTxt[lastWord].endsWith('.')) {
//     splitedTxt[lastWord] = splitedTxt[lastWord].slice(0, -1)
// }

// console.log(splitedTxt)

// Task 1 Given an array of integers, return a new array with each value doubled. Input Output

// const array = [1, 5, 6, -5, 30, 10, 25]

// const newArray = array.map(n => n * 2)

// console.log(newArray)

// Task 2 Write a code which receives an array and a number as arguments and returns a new array from the elements of the given array which are larger than the given number.

// function filterGreaterThan(arr, number) {
//     const result = []

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > number) {
//             result.push(arr[i])
//         }
//     }

//     return result
// }

// const result = filterGreaterThan([10, 25, 16, -5, 30, 15, 24], 16)
// console.log(result)

// Task 3 Given an array of numbers.Write a code to separate odd and even numbers in different arrays.

// const numbers = [45, 12, 3, 6, 17, 0]

// const odd = numbers.filter(num => num % 2 !== 0)
// const even = numbers.filter(num => num % 2 === 0)

// console.log(odd, even)

// Task 5 Given sorted array of unique integers, write a function that returns the index of the given number.

// function getIndexOfNumber(arr = [], num) {
//     return arr.indexOf(num)
// }

// const index = getIndexOfNumber([1, 2, 5, 7, 8], 8)
// console.log(index)

// -------------------------------------------------------------
// 1. Concatenate the two arrays

// const arr1 = [1, 2, 3, 4];
// const arr2 = [5, 6, 7, 8, 9];

// const arr3 = arr1.concat(arr2)

// console.log(arr3)

// 2. Convert a long phrase to its acronym.

// function getAcrronym(sentence = '') {
//     return sentence.split(' ').reduce((acronym, word) => {
//         return acronym + word[0].toUpperCase()
//     }, '')
// }

// console.log(getAcrronym('Prisoner of War'))

// 4. Write a function which returns array of usernames.

// function getUserNames(arr = []) {
//     return arr.map(item => {
//         return item.username
//     })
// }

// console.log(getUserNames([
//     {
//         username: "Yuri Gagarin",
//         lang: "ru",
//     },

//     {
//         username: "Nil Armstrong",
//         lang: "ENG",
//     },
// ]))

// 5. Write a function which returns array of lengths of user names

// function getUsernameLengths(users = []) {
//     return users.map(user => {
//         return user.username.length
//     })
// }

// console.log(getUsernameLengths([
//     {
//         username: "Yuri Gagarin",
//         lang: "ru",
//     },
//     {
//         username: "Nil Armstrong",
//         lang: "ENG",
//     },
// ]))

// 7. Given an array, return a new array that only includes the numbers.

// function parseInteger(numbers = []) {
//     return numbers.map(num => {
//         return parseInt(num) || null
//     })
// }

// console.log(parseInteger(['1', '2', '2323']))

// 7. Given an array, return a new array that only includes the numbers.

// function returnArrayOfNumbers(arr = []) {
//     return arr.filter(item => {
//         return typeof item === 'number' && item
//     })
// }

// console.log(returnArrayOfNumbers(
//     [1, 2, "a", true, {}, undefined, 55, false, "hi", null, 166, NaN]
// ))

// 8. Write a function which remove users with language equals to 'ru'.

// function filterUsers(users = []) {
//     return users.filter(user => {
//         return user.lang === 'ENG'
//     })
// }

// console.log(filterUsers(
//     [
//         {
//             username: "Yuri Gagarin",
//             lang: "ru",
//         },

//         {
//             username: "Nil Armstrong",
//             lang: "ENG",
//         },
//     ]
// ))

// 9. Write a function which filters object by field.

// function filterByField(users = [], field) {
//     return users.filter(user => {
//         return user[field]
//     })
// }

// console.log(filterByField([
//     {
//         username: "Yuri Gagarin",
//         lang: "ru",
//         isAstronaut: true,
//     },
//     {
//         username: "Nil Armstrong",
//         lang: "ENG",
//         isAstronaut: true,
//     },
//     {
//         username: "Elon Musk",
//         isAstronaut: false,
//     },
// ], 'isAstronaut'))

// 10. Given an array, return the sum of numbers that are 18 or over.

// function sumOfNumbers(arr = []) {
//     return arr.reduce((acc, num) => {
//         return num > 18 ? acc + num : acc
//     }, 0)
// }

// console.log(sumOfNumbers(
//     [1, 22, 55, 166, 5, 36, 11, 205, 333, 95, 62, 10, 43]
// ))

// 11. Write a function which calculates average age of users.

// function getAverageAge(users = []) {
//     const totalage = users.reduce((age, user) => {
//         return age + user.age
//     }, 0)

//     return totalage / 2
// }

// console.log(getAverageAge(
//     [
//         {
//             username: "Yuri Gagarin",
//             lang: "ru",
//             age: 56,
//         },

//         {
//             username: "Nil Armstrong",
//             lang: "ENG",
//             age: 54,
//         },
//     ]
// ))

// 12. Create a function that takes an array of numbers arr, a string str and return an array of numbers as per the following rules:

// function getSortedCallback(order = '') {
//     return (a, b) => order === 'Asc' ? a - b : b - a
// }

// function sortBy(arr = [], order = '') {
//     if (order === 'Asc' || order === 'Desc') {
//         console.log(order)
//         return arr.sort(getSortedCallback(order))
//     }

//     return arr
// }

// console.log(sortBy([4, 3, 2, 1], 'Asc'))