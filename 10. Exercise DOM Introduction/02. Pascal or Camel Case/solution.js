function solve() {
    const input = document.querySelector('#text').value.toLowerCase().spit(' ');
    const conversion = document.querySelector('#naming-convention').value.toLowerCase();

    const resultEl = document.querySelector('#result');

    if (input == '' || conversion == '') return;
 
    // check if we support convention
      // perform text transform
    // return error

    let result = '';

    if (conversion == 'camel case') {

      result = input[0] + input.slice(1).map((word) => word[0].toUpperCase() + word.slice(1)).join('');

    } else if ( conversion == 'pascal case') {

      result = input.map((word) => word[0].toUpperCase() + word.slice(1)).join('');;

    } else {

      result = 'Error!'

    }

    result.textContent = result;
  }