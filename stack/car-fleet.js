const carFleet = function(target, position, speed) {
    const cars = position.map((pos, index) => [pos, speed[index]]);
    cars.sort((a, b) => b[0] - a[0]);
    
    let fleets = 0;
    let timeToReach = 0;

    for (const [pos, spd] of cars) {
        const time = (target - pos) / spd;
        if (time > timeToReach) {
            fleets++;
            timeToReach = time;
        }
    }

    return fleets;
};
console.log(carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3])); // 3
console.log(carFleet(10, [3], [3]));                         // 1
console.log(carFleet(100, [0, 2, 4], [4, 2, 1]));            // 1   