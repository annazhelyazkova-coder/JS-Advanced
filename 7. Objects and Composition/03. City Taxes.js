function cityRecord(name, population, treasury) {
    const city = {
        name,               //съкратен запис на това отдолу
        population,
        treasury,
        taxRate: 10,
        collectTaxes() {
            this.treasury += Math.floor(this.population * this.taxRate)
        },
        applyGrowth(percent) {
            this.population += Math.floor((percent / 100) * this.population)
        },
        applyRecession(percent) {
            this.treasury -= Math.ceil((percent / 100) * this.treasury)
        }
    };
    
    // city.name = name;
    // city.population = population;
    // city.treasury = treasury;
    //city.taxRate = 10;

    // city.collectTaxes = function() {
    //     this.treasury += Math.floor(this.population * this.taxRate)
    // };

    // city.applyGrowth = function(percent) {
    //     this.population += Math.floor((percent / 100) * this.population)
    // };
    
    // city.applyRecession = function(percent) {
    //     this.treasury -= Math.ceil((percent / 100) * this.treasury)
    // };

    return city;

} //това е factory function - създава обекти по дадени параметри и ги връща

const result = cityRecord('Tortuga', 7000, 15000);
console.log(result);
    
result.collectTaxes();
console.log(result);

result.applyGrowth(5);
console.log(result);

result.applyRecession(7);
console.log(result);