function storeCatalogue(data) {
    const store = {};

    for (let ell of data) {
        let [key, value] = ell.split(" : ");
        value = Number(value);
        store[key] = value;
    }

    let sortResult = Object.entries(store).sort((arrA, arrB) => arrA[0].localeCompare(arrB[0]));
    let currentGroupChar = "";

    for (let [key, value] of sortResult) {
        if(currentGroupChar !== key[0]) {
            currentGroupChar = key[0];
            console.log(currentGroupChar);
        }
        console.log(`${key}: ${value}`);
    }
}
storeCatalogue(['Apricot : 20.4',
    'Fridge : 1500',
    'TV : 1499',
    'Deodorant : 10',
    'Boiler : 300',
    'Apple : 1.25',
    'Anti-Bug Spray : 15',
    'T-Shirt : 10']);

