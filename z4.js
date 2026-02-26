
const strings = ["apple", "banana", "kiwi", "orange", "grape", "pear", "plum"];
const groupedByLength = strings.reduce((acc, str) => {
    const length = str.length;
    
    if (!acc[length]) {
        acc[length] = [];
    }
    
    acc[length].push(str);
    
    return acc;
}, {});

console.log(groupedByLength);