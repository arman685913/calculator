
//history
const history = document.getElementById('btnHistory');
let counter = 1;
//equal function
document.getElementById('btn-equal').addEventListener('click', () => {
    const input = display.value;
    if(!input) return;

    try {
        result.value = eval(input);
        let span = document.createElement('li');
        span.innerText =`${counter}| ${display.value} = ${result.value} ,`;
        span.classList.add('overflow-x-auto')
        span.style.display = 'block';
        history.prepend(span);
        counter++;
        display.value = '';
    } catch {
        result.value = 'Error';
    }
});


