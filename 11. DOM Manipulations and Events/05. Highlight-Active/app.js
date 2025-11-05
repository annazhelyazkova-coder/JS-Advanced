function focused() {
    const container = document.querySelector('div');

    container.addEventListener('focusin', function(e) {
        e.target.parentElement.classList.add('focused');
    });

    container.addEventListener('focusout', function(e) {
        e.target.parentElement.classList.remove('focused');
    });
}