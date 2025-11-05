function extractIncreasingSubsequence(arr) {
    let biggestOne = arr.shift();
    let result = [];
    result.push(biggestOne);

    for (let el of arr) {
        if (el >= biggestOne) {
            result.push(el);
            biggestOne = el;
        }
    }
    return result;

}
console.log(extractIncreasingSubsequence ([1, 
    3, 
    8, 
    4, 
    10, 
    12, 
    3, 
    2, 
    24]
    ));

console.log(extractIncreasingSubsequence ([1, 
    2, 
    3,
    4]
    ));

console.log(extractIncreasingSubsequence ([20, 
    3, 
    2, 
    15,
    6, 
    1]
    ));