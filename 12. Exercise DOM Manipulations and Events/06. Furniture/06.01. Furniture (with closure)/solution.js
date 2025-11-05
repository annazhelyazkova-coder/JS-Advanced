function solve() {
  const td = (attr, content) => e('td', attr, content);
  const img = (src) => e('img', { src });
  const check = () => e('input', { type: 'checkbox' });

  const [input, output] = document.querySelectorAll('textarea');
  const [generateBtn, buyBtn] = document.querySelectorAll('button');
  const table = document.querySelector('tbody');

  generateBtn.addEventListener('click', parseInput)
      
  let data = [];
      
  function parseInput() {
      const json = input.value;
      data = JSON.parse(inputEl.value);
  }
      
  for (let entry of data) {
      table.appendChild(createRow(entry));
  }

  function createRow(entry) {

      const row = document.createElement('tr');
      //row.appendChild(td('img', entry.img));
      row.appendChild(td(img(entry.img)));
      //row.appendChild(td('text', entry.name));
      row.appendChild(td(document.createTextNode(entry.name)));
      //row.appendChild(td('text', entry.price));
      row.appendChild(td(document.createTextNode(entry.price)));
      //row.appendChild(td('text', entry.decFactor));
      row.appendChild(td(document.createTextNode(entry.decFactor)));
      
      const checkbox = check();
      
      //row.appendChild(td('check'));
      row.appendChild(td(checkbox));
      

      entry.checked = () => checkbox.checked;

      return row;
  }

  function summary() {
    console.log(data);
  }

  /*function td(type, content) {
    const result = document.createElement('td');
    let child;

    if (type == 'text') {
      child = document.createElement('p');
      child.textContent = content;
    } else if (type == 'img') {
      child = document.createElement('img');
      child.src = content;
    } else if (type == 'check') {
      child = document.createElement('input');
      child.type = 'checkbox';
    }
    
    result.appendChild(child);

    return result;
    }*/

    function e(type, attr, content) {
      const result = document.createElement(type);
      
      /*for (let prop in attr) {
        result[prop = attr[prop]];
      }*/
      
      Object.assign(result, attr);

      if (content) {
        result.appendChild(content);
      }

      return result;
  }
}