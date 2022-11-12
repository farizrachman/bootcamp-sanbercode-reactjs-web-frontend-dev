let arr = [ 5, 4, 9, 11, 8, 7, 13]

const multiArr = arr.map((val, index) => {
    if(index%2 === 1){
        return val * 3;        
    } else {
        return val * 2;
    }
});

console.log(multiArr);