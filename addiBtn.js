//add number btn
for(let i = 0; i <= 9 ; i++){
    document.getElementById(`btn-${i}`).addEventListener('click',
        function(){
            const thisBTn = document.getElementById(`btn-${i}`).innerText;
            const pushValue = display.value + thisBTn;
            display.value = pushValue;
        }
    )
}

//add operation btn
//add
document.getElementById(`btn-add`).addEventListener('click',
    function(){
        const thisBTn = document.getElementById(`btn-add`).innerText;
        const pushValue = display.value + thisBTn;
        display.value = pushValue;
    }
)
//subtraction
document.getElementById(`btn-sub`).addEventListener('click',
    function(){
        const thisBTn = document.getElementById(`btn-sub`).innerText;
        const pushValue = display.value + thisBTn;
        display.value = pushValue;
    }
)
//multiply
document.getElementById(`btn-mul`).addEventListener('click',
    function(){
        const thisBTn = document.getElementById(`btn-mul`).innerText;
        const pushValue = display.value + thisBTn;
        display.value = pushValue;
    }
)
//division
document.getElementById(`btn-div`).addEventListener('click',
    function(){
        const thisBTn = document.getElementById(`btn-div`).innerText;
        const pushValue = display.value + thisBTn;
        display.value = pushValue;
    }
)
// dot
document.getElementById(`btn-dot`).addEventListener('click',
    function(){
        const thisBTn = document.getElementById(`btn-dot`).innerText;
        const pushValue = display.value + thisBTn;
        display.value = pushValue;
    }
)




