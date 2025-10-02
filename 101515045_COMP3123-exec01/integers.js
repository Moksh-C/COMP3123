//Exercise 2
function findLargest(num1, num2, num3) {
    let largest = num1;
    
    if (num2 > largest) {
        largest = num2;
    }
    
    if (num3 > largest) {
        largest = num3;
    }
    
    return largest;
}

console.log(findLargest(1, 0, 1));
console.log(findLargest(0, -10, -20));
console.log(findLargest(1000, 510, 440));