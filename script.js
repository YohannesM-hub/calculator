const inputElement = document.querySelector('.numberinput');
let inputs='';
let operator='';
let result=0;
console.log(inputs);
function inputNumbers(x){
    if(x === 'back'){
        inputs=inputs.slice(0, -1);
        inputElement.value = inputs;
    }
    else if(x === 'clear'){
        inputs='';
        inputElement.value = inputs;
    }
    else if(Number(x) >= 0 && Number(x) <= 9){
        inputs=inputs + x;
        inputElement.value = inputs;
    }
    else if(x === '+'||x === '-'||x === '*'||x === '/'||x==='.'){
        inputs += x;
        inputElement.value = inputs;
    }
    else if(x === 'result'){
        result= eval(inputs);
        inputElement.value = result;
        inputs=String(result);
    }
    else{
        console.log('Invalid');
    }
    console.log(`inputs: ${inputs}`);
    console.log(`result: ${result}`);
}