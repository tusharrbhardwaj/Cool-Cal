const display = document.querySelector('.display');
display.value = ""
const buttons = document.querySelectorAll('.inputs button');


let current = "";

buttons.forEach(button => {
    button.addEventListener("click",function(){
        const value = button.textContent;

        if (value === 'C'){
            display.value = ""
        }

        else if (value === "="){
            display.value = eval(display.value);
        }

        else{
            display.value += value;
        }
    });
});

display.value += buttons.textContent;