function repeatString(string, repeats) {
    if (repeats < 0) {
        return "ERROR"
    }
    let repeatedStrings = "";
    for (let i = 0; i < repeats; i++) {
        repeatedStrings += string;
    }
    return repeatedStrings
}
// Do not edit below this line
module.exports = repeatString;
