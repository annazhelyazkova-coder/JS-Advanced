function addItem() {
    // get references to the input and output elements
    // read input value
    // create new LI element and set its text content
    // append the new element to the output list
    // clear the input field

    const input = document.getElementById('newTextItem');
    const list = document.getElementById('items');
   
    const text = input.value;
    
    if (!text) {
        return;
    }
    
    const newItem = document.createElement('li');
    newItem.textContent = text;

    list.appendChild('newItem');

    input.value = '';
}