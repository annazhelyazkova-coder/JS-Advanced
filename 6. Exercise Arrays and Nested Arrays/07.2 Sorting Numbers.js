function sortingNumbers(arr) {
    //решението работи, НО не е добра практика да се итерира върху колекция, която се модифицира!!!
    arr.sort((a, b) => a - b);
    let result = [];
    let length = Math.floor(arr.length / 2);
    let index = 0
    while (arr.length !== 0) {
        if (index % 2 === 0) {
            result.push(arr.shift());
        } else {
            result.push(arr.pop());
        }
        index++;
    }
    return result;
}
console.log(sortingNumbers ([1, 65, 3, 52, 48, 63, 31, -3, 18, 56]));
console.log(sortingNumbers ([22, 9, 63, 3, 2, 19, 54, 11, 21, 18]));