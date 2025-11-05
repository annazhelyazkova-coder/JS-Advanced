function search() {
   // get input
   // get output
   // validate input
   // search
   // clear input for next search
   // change element styling
   // print number of results
   
   const townsList = document.querySelector('#towns');
   const searchFiled = document.querySelector('#searchText');
   const resultEl = document.querySelector('#result');

   const searchStr = searchFiled.value.toLowerCase();

   if ( searchStr == '' ) return;

   const townsArray = Array.from(townsList.children);
   const towns = townsArray.map((el) => el.textContent.toLowerCase());

   townsArray.forEach((el) => {
      el.style.fontWeight = 'normal';
      el.style.textDecoration = 'none';
   });

   let result = [];

   for (let i = 0; i < towns.length; i++) {
      if ( towns[i].indexOf(searchStr) >= 0)
         result.push(i);
   }

   result.forEach((position, index) => {
      townsList.children[position].style.fontWeight = 'bold';
      townsList.children[position].style.textDecoration = 'underline';
   });

   resultEl.textContent = `${result.length} matches found`;
   
   searchFiled.value = '';
}
