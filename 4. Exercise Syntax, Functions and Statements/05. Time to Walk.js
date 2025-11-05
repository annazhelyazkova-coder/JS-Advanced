function timeToWalk (steps, footprintLength, speed){
    
    let distanceInM = steps * footprintLength;

    let speedInS = speed / 3.6;

    let time = distanceInM / speedInS;
    
    let res = Math.floor(distanceInM / 500);

   
    let timeInMinutes = Math.floor(time / 60);
    let timeInSeconds = Math.round(time - timeInMinutes * 60);
    timeInMinutes += res;
    let timeInHours = Math.floor(timeInMinutes /60);
    timeInMinutes = timeInMinutes % 60;

    let hoursToPrint = timeInHours < 10 ? `0${timeInHours}` : `${timeInHours}`;
    let minutesToPrint = timeInMinutes < 10 ? `0${timeInMinutes}` : `${timeInMinutes}`;
    let secsToPrint = timeInSeconds < 10 ? `0${timeInSeconds}` : `${timeInSeconds}`;

    console.log(`${hoursToPrint}:${minutesToPrint}:${secsToPrint}`);
}
timeToWalk (4000, 0.60, 5);
timeToWalk (2564, 0.70, 5.5);