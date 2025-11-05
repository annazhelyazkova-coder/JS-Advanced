function negativePositiveNumbers(arr) {
    let result = [];
    
    for (let element of arr){
        if (element < 0) {
            result.unshift(element);
        } else {
            result.push(element);
        }
    }
    for (let element of result) {
        console.log(element);
    }
}
negativePositiveNumbers([7, -2, 8, 9]);
negativePositiveNumbers([3, -2, 0, -1]);