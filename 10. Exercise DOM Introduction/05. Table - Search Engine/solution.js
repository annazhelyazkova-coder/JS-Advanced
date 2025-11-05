function solve() {
   document.querySelector('#searchBtn').addEventListener('click', onClick);

   function onClick() {
      const studentsListRows = document.querySelectorAll('table tbody tr');
      const searchFieldEl = document.querySelector('#searchField');
      const searchStr = searchFieldEl.value.toLowerCase();

      const studentsList = Array.from(studentsListRows).map((el) => el.innerText.toLowerCase());

      if ( searchStr == '' ) return;

      const result = [];

      studentsListRows.forEach(el => {
         el.classList.remove('select');
      })

      for( let i= 0; i < studentsList.length; i++ ) {
         if (studentsList[i].indexOf(searchStr) >= 0) {
            result.push(i);
         }
      }
      
      result.forEach((position, index) => {
         studentsListRows[position].classList.add('select');

      })

      searchFieldEl.value = '';
   }
}