function carFactory(order) {
    function getCarriage (type, color) {
        return{
            type,
            color
        }
    }

    const engineType = {
    Small: { power: 90, volume: 1800 },
    Normal: { power: 120, volume: 2400 },
    Monster: { power: 200, volume: 3500 }
}
    
    let car = {model: "",   //model: null,
    engine: {},             //engine: null,
    carriage: {},           //carriage: null,
    wheels: []              //wheels: null
}

let carEngine = null;

car.model = order.model;

if (order.power <= 90) {
    carEngine = "Small"
} else if (order.power <= 120) {
    carEngine = "Normal"
} else {
    carEngine = "Monster"
}
car.engine = engineType[carEngine]

car.carriage = order.carriage === 'hatchback' ? getCarriage("hatchback", order.color) : getCarriage("coupe", order.color)

    let wheelsSize = order.wheelsize % 2 === 0 ? order.wheelsize - 1 : order.wheelsize;
    car.wheels = new Array(4).fill(wheelsSize);

    return car
}
console.log(carFactory({ model: 'VW Golf II',
  power: 90,
  color: 'blue',
  carriage: 'hatchback',
  wheelsize: 14 }));

console.log(carFactory({ model: 'Opel Vectra',
    power: 110,
    color: 'grey',
    carriage: 'coupe',
    wheelsize: 17 }));