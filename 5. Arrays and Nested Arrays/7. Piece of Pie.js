function pieceOfPie (arr, start, end) {
    // find starting and ending indexes
    let startingIndex = arr.indexOf(start);
    let endingIndex = arr.indexOf(end) + 1;


    //return part of the input array from starting and ending index, inclusive
    const result = arr.slice(startingIndex, endingIndex)
    return result;

}
console.log(pieceOfPie(['Pumpkin Pie',
    'Key Lime Pie',
    'Cherry Pie',
    'Lemon Meringue Pie',
    'Sugar Cream Pie'],
    'Key Lime Pie',
    'Lemon Meringue Pie'));

console.log(pieceOfPie(['Apple Crisp',
        'Mississippi Mud Pie',
        'Pot Pie',
        'Steak and Cheese Pie',
        'Butter Chicken Pie',
        'Smoked Fish Pie'],
        'Pot Pie',
        'Smoked Fish Pie'));