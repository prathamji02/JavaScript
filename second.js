

let expression = "3+5*88/22-5/1"
let operand1 = 0;

let operand2 = 0;


function calc(expression){

    let array = expression.split('');
    // console.log(array);
    if( isNaN(expression[0])){
        console.log("Invalid Expression");
    }

    for(let i = 0; i <= expression.length ; i++){
        if(expression[i] == "/"){
         console.log("I am in");
            if( !(/[+\-*/%]/.test(array[i-2]))  && (i-2) >=0 ){

                operand1 = array[i-1] + (array[i-2]);
                // console.log("I am in");
            }
            if( !(/[+\-*/%]/.test(array[i+2])) && (i+2) <= array.length){
                console.log(array[i+1],array[i+2]);
                operand2 =  (array[i+1]) + array[i+2] ;
                } 
            console.log(operand1);
                console.log(operand2);
            let result = div(operand1,operand2);
            console.log(result);
        }
    }

    // console.log(expression);
}

function sum(a,b){
    return (a+b);
}

function sub(a,b){
    return (a-b);
}

function mul(a,b){
    return (a*b);
}

function div(a,b){
    return (a/b);
}

calc(expression);