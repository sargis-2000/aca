// function myForEach(array = [], cb = () => { }) {
//     for (let i = 0; i < array.length; i++) {
//         cb(array[index], i, array)
//     }
// }

// [1, 2, 3].forEach(() => {})

// function myMap(array, cb = () => { }) {
//     const newArray = []

//     for (let i = 0; i < array.length; i++) {
//         newArray.push(cb(array[i], i, array))
//     }

//     return newArray
// }

// myMap([1, 2, 3], () => { })

// function myFilter(array, cb = () => { }) {
//     const newArray = []

//     for (let i = 0; i < array.length; i++) {
//         if (cb(array[i], i, array)) {
//             newArray.push(cb(array[i], i, array))
//         }
//     }

//     return newArray
// }

// myFilter([1, 2, 3], () => { })

function myReduce(array = [], cb, initialValue) {
    const hasInitialValue = typeof initialValue !== 'undefined'

    let aggregator = hasInitialValue ? initialValue : array[0]

    for (let idx = hasInitialValue ? 0 : 1; idx < array.length; idx++) {
        aggregator = cb(aggregator, array[idx], idx, array)
    }

    return aggregator
}