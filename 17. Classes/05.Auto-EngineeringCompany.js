function parseCars(carData) {
    const registry = {};

    for (let entry of carData) {
        let [brand, model, count] = entry.split ('|');
        count = Number(count);

        if(registry.hasOwnProperty(brand) == false) {
            registry[brand] = new CarBrand(brand);
        }

        registry[brand].add(model, count);
    }

    console.log(Object.values(registry).join('\n'));
    
}

class CarBrand {
    name;
    models;

    constructor(name) {
        this.name = name;
        this.models = new Map ()
    }

    add(model, count) {
        if (this.models.has(model) == false) {
            this.models.set(model, new CarModel(model));
        }

        this.models.get(model).add(count);
    }

    toString() {
        return `${this.name}
${[...this.models.values()].join('\n')}`;
    }
}


class CarModel {
    name;
    count;

    constructor(name, count = 0){
        this.name = name;
        this.count = count;
    }

    add(count) {
        this.count += count;
    }

    toString() {
        return `###${this.name} -> ${this.count}`
    }
}

parseCars (['Audi | Q7 | 1000',
'Audi | Q6 | 100',
'BMW | X5 | 1000',
'BMW | X6 | 100',
'Citroen | C4 | 123',
'Volga | GAZ-24 | 1000000',
'Lada | Niva | 1000000',
'Lada | Jigula | 1000000',
'Citroen | C4 | 22',
'Citroen | C5 | 10']);