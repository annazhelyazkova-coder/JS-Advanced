function extractIncreasingSubsequence(arr) {
    let biggestOne = Number.MIN_SAFE_INTEGER;

    return arr.filer((el) => {
        if(el >= biggestOne) {
            biggestOne = el;
            return true;
        }
        return false;
   }) 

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