function getWordScore(word = '') {
    const scoreByChar = ['aeioulnrst', 'dg', 'bcmp', 'fhvwy', 'k', 'jx', 'qz']

    return word.split().reduce((score, char) => {
        return score + scoreByChar.findIndex(item => item.includes(char)) + 1
    }, 0)
}