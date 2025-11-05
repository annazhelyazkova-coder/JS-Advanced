const input = document.getElementById('newTextItem');
const list = document.getElementById('items');

list.addEventListener('click', onClick);

function addItem() {
    // const input = document.getElementById('newTextItem');
    // const list = document.getElementById('items');
   
    const text = input.value;
    
    if (!text) {
        return;
    }
    
    const newItem = document.createElement('li');
    newItem.textContent = text;

    const deleteBtn = document.createElement('a');
    deleteBtn.textContent = '[Delete]';
    deleteBtn.href = '#'
    newItem.appendChild(deleteBtn );
    // deleteBtn.addEventListener('click', onClick);

    list.appendChild(newItem);

    input.value = '';

    /* function onClick(e) {
         const btn = e.target;
         btn.parentElement.remove();
    } */
}

function onClick(e) {
    const btn = e.target;
    
    if (btn.tagName != 'A' ) {
        return;
    }
    
    btn.parentElement.remove();
}