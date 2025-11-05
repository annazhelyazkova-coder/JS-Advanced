function biggerHalf (arr) {
    //sort input array
    arr.sort((a, b) => a - b);

    // find middle of array
    let middle = Math.floor(arr.length / 2);

    // create new array starting from the middle until the end of the array
    let result = [];

    for (let i = middle; i < arr.length; i++) {
        result.push(arr[i]);
    }
    
    //return result
    return result;

}
console.log(biggerHalf([4, 7, 2, 5]));
console.log(biggerHalf([3, 19, 14, 7, 2, 19, 6]));