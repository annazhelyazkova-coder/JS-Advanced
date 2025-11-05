function attachEventsListeners() {
    
    const inputDistanceEl = document.querySelector('#inputDistance'); 
    const inputDistanceUnitsEl = document.querySelector('#inputUnits'); 

    const outputDistanceEl = document.querySelector('#outputDistance'); 
    const outputDistanceUnitsEl = document.querySelector('#outputUnits'); 

    const convertBtnEl = document.querySelector('#convert');

    const units = {
        km: 1000000,
        m: 1000,
        cm: 10,
        mm: 1,
        mi: 1609344,
        yrd: 914.4,
        ft: 304.8,
        in: 25.4
    } 

    convertBtnEl.addEventListener('click', (e) => {
    
        const ia = Number(inputDistanceEl.value);
        const iu = inputDistanceUnitsEl.value;
        const ou = outputDistanceUnitsEl.value;

        outputDistanceEl.value = Number( ( ia * units[iu] ) / units[ou] ).toFixed(4);

    });
}