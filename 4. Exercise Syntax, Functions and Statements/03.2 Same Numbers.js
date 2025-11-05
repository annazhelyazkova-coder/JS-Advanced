function sameNumbers(num) {
    let isSame = true;
    let sum = 0;

    num.toString()                  //-> "1234"
        .split("")                  //-> ["1", "2", "3", "4"]
        .map(Number)                //-> [1, 2, 3, 4]
        .forEach((x,i,self) => {    // self -> [1, 2, 3, 4]
            if(x !== self[0]) {
            isSame = false;
            }
        sum += x; 
    });
    console.log(isSame);
    console.log(sum);
}
sameNumbers(2222222);
sameNumbers(1234);