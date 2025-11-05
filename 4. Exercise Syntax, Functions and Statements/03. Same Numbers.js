function sameNumbers(num) {
    
    let numAsString = num.toString(); //String(num) // "" + num
    
    let isSame = true;

    let sum = 0;
    
    let firstDigit = numAsString[0];

    for(let i = 0; i < numAsString.length; i++) {
        if (numAsString[i] !== firstDigit){
            isSame = false;
        }
        sum += Number(numAsString[i]);
    }
    console.log (isSame);
    console.log (sum);
}
sameNumbers(2222222)
sameNumbers(1234)