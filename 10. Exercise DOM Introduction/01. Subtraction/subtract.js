function subtract() {
    const firstNumber = document.querySelector('#firstNumber');
    const secondNumber = document.querySelector('#secondNumber');

    const result = document.querySelector('#result');

    result.textContent = Number(firstNumber.value) - Number(secondNumber.value);
}