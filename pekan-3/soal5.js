const sumFunction = (...rest) => {
    let result = 0;

    for (value of rest) {
        result += value;
    }

    return result;
}

console.log(sumFunction(3, 5));
console.log(sumFunction(1, 3, 5, 2, 4));
console.log(sumFunction(12, 7, 2, 5, 1));