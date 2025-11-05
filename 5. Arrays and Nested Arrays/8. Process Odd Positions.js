function processOddPositions (arr) {
    // find elements at odd indexes
    let filtered = arr.filter((x, i) => i % 2);
    
    //double them
    let doubled = filtered.map(x => x* 2);
    
    //reverse them
    let reversed = doubled.reverse();
    
    //print on single line
    let joined = reversed.join(' ');

    return joined;

    // или по-кратко решение, което не се препоръчва защото трудно за четене
    console.log(arr.filter((x, i) => i % 2).map(x => x* 2).reverse().join(' '));
}
console.log(processOddPositions([10, 15, 20, 25]));
console.log(processOddPositions([10,15,20,25]));