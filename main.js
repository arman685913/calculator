const display = document.getElementById('display');
const result = document.getElementById('result');

//AC btn
document.getElementById('btn-ac').addEventListener('click',
    function(){
        display.value = '';
        result.value = 0;
    }
)

//backBtn
document.getElementById(`btn-back`).addEventListener('click',
    function(){
        const backValues = display.value.slice(0, -1)
        display.value = backValues;
    }
)

//half
document.getElementById('btn-half').addEventListener('click',
    function half() {
        const half =  display.value / 2;
        result.value = half ;
        let span = document.createElement('li');
        span.innerText =`${counter}| ${display.value} ½ = ${result.value} ,`;
        span.classList.add('overflow-x-auto')
        span.style.display = 'block';
        history.prepend(span);
        counter++;
        display.value = '';
    }
)

//roots
document.getElementById('btn-root').addEventListener('click',
    function roots(){
        const root = display.value;
        const roots = Math.sqrt(root);
        result.value = roots;
        let span = document.createElement('li');
        span.innerText =`${counter}| √${display.value} = ${result.value} ,`;
        span.classList.add('overflow-x-auto')
        span.style.display = 'block';
        history.prepend(span);
        counter++;
        display.value = '';
    }
)

//square
document.getElementById('btn-square').addEventListener('click',
    function square(){
        const square = display.value * display.value;
        result.value = square ;
        let span = document.createElement('li');
        span.innerText =`${counter}| ${display.value}² = ${result.value} ,`;
        span.classList.add('overflow-x-auto')
        span.style.display = 'block';
        history.prepend(span);
        counter++;
        display.value = '';
    }
)
  
//percent
document.getElementById('btnPercent').addEventListener('click', function() {
    if(display.value) {
        let span = document.createElement('li');
        span.innerText =`% of ${display.value} .`;
        span.classList.add('overflow-x-auto')
        span.style.display = 'block';
        history.prepend(span);
        display.value = parseFloat(display.value) / 100 + '*';
    }
});