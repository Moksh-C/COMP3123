//Exercise 3
function moveLastThree(str) {
    if (str.length <= 3) {
        return str;
    }
    return str.slice(-3) + str.slice(0, -3);
}

console.log(moveLastThree("Python"));
console.log(moveLastThree("JavaScript"));
console.log(moveLastThree("Hi"));