function solve() {

    let status = '';

    const messageEl = document.querySelector('#check p');
    const tableEl = document.querySelector('#table');

    const btnCheck = document.querySelectorAll('button')[0];
    const btnReset = document.querySelectorAll('button')[1];
 
    btnCheck.addEventListener('click', (e) => {

        const rows = document.querySelectorAll(('table tbody tr'));

        rows.forEach(row => {
            const rowValues = [...row.querySelectorAll('input')].map(i => i.value);
            const duplicates = rowValues.filter((item, index) => rowValues.indexOf(item) !== index);

            status += (duplicates.length >0) ? '0' : '1';
        })

        status += 'x';

        for (let i = 1; i <=3; i++) {
            const columnValues = [...tableEl.querySelector(`tbody tr td:nth-child(${i}) input`)].map(i => i.value);
            const duplicates = columnValues.filter((item, index) => columnValues.indexOf(item) !== index);
            
            status += (duplicates.length >0) ? '0' : '1';
        }

        if (status == '111x111') {
            tableEl.style.border = '2px solid green';
            check.style.color = 'red';
            check.textContent = 'You solve it! Congratulations!'
        } else {
            tableEl.style.border = '2px solid green';
            check.style.color = 'green';
            check.textContent = 'NOP! You are not done yet...'
        }

        status = '';

        });

        tableEl.style.border = '';
        messageEl.textContent = '';

        [...tableEl.querySelectorAll('input[type="number"]')].forEach(input => {
            input.value = "";
        });

}