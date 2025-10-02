//Exercise 1
function capitalizeWords(str) {
    let words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    
    return words.join(' ');
}
console.log(capitalizeWords("hello world")); 
console.log(capitalizeWords("javascript is fun")); 
console.log(capitalizeWords("i love programming")); 