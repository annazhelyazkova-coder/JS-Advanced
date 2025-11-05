function cityRecord(name, population, treasury) {
    const city = {};

    city.name = name;
    city.population = population;
    city.treasury = treasury;

    return city;
}

const result = cityRecord('Tortuga', 7000, 15000);

console.log(result);
//||
 
function createRecord(name, population, treasury) {
    return {
    name,
    population,
    treasury
    };
}