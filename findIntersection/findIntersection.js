function findIntersection(arr1 = [], arr2 = []) {
    return arr1.filter(item => arr2.includes(item))
}

console.log(findIntersection(['a', 'b', 'c'], ['b', 'c', 'd']))