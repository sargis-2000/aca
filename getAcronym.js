function getAcrronym(sentence = '') {
    return sentence.split(' ').reduce((acronym, word) => {
        return acronym + word[0].toUpperCase()
    }, '')
}