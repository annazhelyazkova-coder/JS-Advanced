function storeCatalogue(data) {
    const store = {};

    for(let el of data) {
        const[key, value] = el.split(" : ");
        const firstCh = key[0];
        if(!store.hasOwnProperty(firstCh)) {
            store[firstCh] = {};
        }
        
        store[firstCh][key] = value
    }

    let sortKey = Object.entries(store).sort((arrA, arrB) => arrA[0].localeCompare(arrB[0]));

    for (let el of sortKey) {
        let [groupChar, productObj] = el
        console.log(groupChar);
        Object.entries(productObj).sort((arrA, arrB) => arrA[0].localeCompare(arrB[0])).forEach(el => {
        console.log(`  ${el[0]}: ${el[1]}`);
    })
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