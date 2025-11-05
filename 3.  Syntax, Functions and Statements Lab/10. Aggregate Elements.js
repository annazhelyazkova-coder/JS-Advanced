function solve(arr) {
    console.log(aggregate(arr, (a, b) => a + b, 0));
    console.log(aggregate(arr, (a, b) =>  b + 1 / 2, 0));
    console.log(aggregate(arr, (a, b) => a + b, ""));

    function aggregate (arr,callback, initValue){
        let sum = initValue;

        arr.forEach (a => {
            sum = callback(a, sum)
    });
        return sum;
     }

}
solve ([1, 2, 3]);