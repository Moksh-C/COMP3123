// Capitalize function 
const capitalize = (str) => {
    const [firstChar, ...rest] = str;
    return firstChar.toUpperCase() + rest.join('');
};

// Using map to capitalize colors
const colors = ['red', 'green', 'blue'];
const capitalizedColors = colors.map(color => capitalize(color));

console.log(capitalizedColors); 