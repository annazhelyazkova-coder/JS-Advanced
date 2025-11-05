function extractIncreasingSubsequence(arr) {
    let biggestOne = Number.MIN_SAFE_INTEGER;
    return arr.reduce((acc, el) => {
        if(el >= biggestOne) {
            acc.push(el);
            biggestOne = el;
        }
        return acc;
   }, []) 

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