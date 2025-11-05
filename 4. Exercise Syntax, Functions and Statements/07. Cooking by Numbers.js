function cookingByNums (arg1, arg2, arg3, arg4, arg5){
    
    let num = Number(arg1);
    let opArr = [arg2, arg3, arg4, arg5, arg6];

    for (let i=0; i < opArr.length; i++){
        let op = opArr [i];
        switch (op) {
            case "chop": num /=2; break;
            case "dice": num = Math.sqrt(num); break;
            case "spice": num += 1; break;
            case "bake": num *= 3; break;
            case "fillet": num *= 0.80; break;
        }
        console.log(num);
    }
    
    // let count = 5;
    // const parser= {
    // increment() { count++; },
    // decrement() { count--; },
    // reset() { count = 0; }
    // }
    // parser[command]();

}
cookingByNums ('32', 'chop', 'chop', 'chop', 'chop', 'chop');
cookingByNums ('9', 'dice', 'spice', 'chop', 'bake', 'fillet');