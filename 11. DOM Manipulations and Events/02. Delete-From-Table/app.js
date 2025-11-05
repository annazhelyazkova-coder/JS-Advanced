function deleteByEmail() {
    // select input
    // read input value
    // select all table rows
    // find all matching rows and remove them
    // clear the input field

    const input = document.querySelector('[name="email"]');
    const pattern = input.value.toLocaleLowerCase();
    const output = document.getElementById('result');
   
    if (!pattern) {
        return;
    }
    
    // const table = document.getElementById('customers');
    // const rows = table.querySelector('tbody tr');

    const rows = document.querySelectorAll('#customers tbody tr');
    let found = false;

    for (let i = 0; i < rows.length; i++) {
        const content = currentRow.children[1];
        if(content.textContent.toLocaleLowerCase().includes(pattern)) {
            currentRow.remove();
            found = true
        }  // only valid bc of NodeList
        
    }

    input.value = '';
    
    if (found) {
        output.textContent = 'Deleted.';
    } else {
    output.textContent = 'Not found.';
    }
}