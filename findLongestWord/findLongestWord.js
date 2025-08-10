function findLongestword(str = '') {
    return str.split(' ')
        .reduce((longest, current) => current.length > longest.length ? current : longest, '')
}

console.log(findLongestword('JavaScript is awesome'))