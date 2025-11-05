function townPopulation(townsArr) {
    const result = {}; //буферна структува => обект (може да е и масив, но с обект е по-ефективно, тъй като няма обхождане)
    
    for (const entry of townsArr) {
        //let [name, population] = entry.split(' <-> '); // Split each string into 'name' and 'population' using ' <-> ' as the separator
        
        const [name, population] = entry.split(' <-> ');

        //population = Number(population); 
    
        // if (result.hasOwnProperty(name)) { // Check if the town 'name' already exists in the 'towns' object
        //     result[name] += population; // If the town exists, add the 'population' to the existing value in 'towns'
        // } else {
        //     result[name] = population; // Update the 'towns' object with the new 'population' value for the 'name'
        // }

        if(!result.hasOwnProperty(name)) {
            result[name] = 0;
        }
        result[name] += Number(population);
    }
    
    // for (const name in result) {
    // console.log(`${name} : ${result[name]}`);
    // }

    console.log(Object.entries(result).map((entry) => `${entry[0]} : ${entry[1]}`).join('\n'));
    //console.log(Object.entries(result).map(([key, value]) => `${key} : ${result[value]}`).join('\n'));
}

townPopulation(['Istanbul <-> 100000',
    'Honk Kong <-> 2100004',
    'Jerusalem <-> 2352344',
    'Mexico City <-> 23401925',
    'Istanbul <-> 1000']);