function GCD(numA, numB) {
    
    let a = numA;
    let b = numB;
    let gcd = numA % numB;
    
    while(gcd !== 0) {
        a = b;
        b = gcd;
        gcd = a % b;
    }

    console.log(b)
}
GCD(15, 5)
GCD(2154, 458)