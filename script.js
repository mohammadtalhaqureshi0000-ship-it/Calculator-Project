function Calc() {
    const input = document.getElementById("input").value;

    let a= -1;
    let operator = "";
    for(let i = 0 ; i <  input.length ; i++ ){
        if(input[i]=== "+"|| input[i]=== "-"||input[i]=== "*"||input[i]=== "/"){
            a = i;
            operator = input[i];
        }

    }

    let num1 = Number(input.slice(0,a));
    let num2 = Number(input.slice(a+1));
    let result = "";
    
    if(operator=== "+") result = num1 + num2;
    if(operator=== "-") result = num1 - num2;
    if(operator=== "*") result = num1 * num2;
    if(operator=== "/") result = num1 / num2;
    document.getElementById("input").value = result;
    }
    function addValue(value){
        document.getElementById("input").value += value; 
    }
    function clearValue(){
        document.getElementById("input").value = "";
    }