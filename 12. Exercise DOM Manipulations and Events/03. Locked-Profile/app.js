function lockedProfile() {
// solution with event delegation
    document.querySelector('main').addEventListener('click', (e) => {
        if ( e.target.nodeName == 'BUTTON' ) {
            
            const profile = e.target.closest('.profile');
            const state = profile.querySelector('input[type="radio"]:checked').value;
    
            if ( state == 'unlock') {
    
                const hiddenFieldEl = profile.querySelector('[id*="HiddenFields"]');
    
                if ( hiddenFieldEl.style.display == 'block') {
    
                    hiddenFieldEl.style.display = 'none';
                    e.target.textContent = 'Show more';
    
                } else {
                
                    hiddenFieldEl.style.display = 'block';
                    e.target.textContent = 'Hide it';
    
                }
            }
        }
    });

/*
[...document.querySelectorAll('button')].forEach(button => {
        button.addEventListener('click', clickEventHandler);
    }); 

function clickEventHandler(e) {

        const profile = e.target.closest('.profile');
        const state = profile.querySelector('input[type="radio"]:checked').value;

        if ( state == 'unlock') {

            const hiddenFieldEl = profile.querySelector('[id*="HiddenFields"]');

            if ( hiddenFieldEl.style.display == 'block') {

                hiddenFieldEl.style.display = 'none';
                e.target.textContent = 'Show more';

            } else {
            
                hiddenFieldEl.style.display = 'block';
                e.target.textContent = 'Hide it';

            }
        }
    }
*/

}