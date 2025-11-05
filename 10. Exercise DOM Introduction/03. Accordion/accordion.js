/*
function toggle() {
    
    //const button = document.getElementsByClassName('button')[0];
    const button = document.querySelector('.button');
    const extra = document.querySelector('#extra');
    const initialDisplay = extra.style.display;

    if (initialDisplay == 'block') {
        extra.style.display = "none";
        button.textContent = "More";
    } else {
        extra.style.display = "block";
        button.textContent = "Less";
    }

}
*/
function toggle() {
    const button = document.querySelector('.button');

    button.classList.toggle('opened');
}
