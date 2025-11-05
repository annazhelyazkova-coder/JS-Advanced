function printEveryElement (arr, step) {
    let index = 0;
    return arr.filter((a, i) => {
        if (i === index) {
            index += step;
            return a;
        }
    });
   
}
console.log(printEveryElement (['5', 
    '20', 
    '31', 
    '4', 
    '20'], 
    2
    ));
    
console.log(printEveryElement (['dsa',
    'asd', 
    'test', 
    'tset'], 
    2
    ));

console.log(printEveryElement (['1', 
    '2',
    '3', 
    '4', 
    '5'], 
    6
    ));