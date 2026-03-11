//Functions
//functions without Parameter
document.write("<h1>Functions in JavaScript</h1>");
document.write("<h2>Functions without Parameter</h2>");

//function definition
function even(){
    document.write("<h3>Even Number Program</h3>");
    for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
}

//function calling
even();
even();

function evennumber(num){
    document.write("<h3>Even Number Program</h3>");
    for(l=0; l<=num; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
}
evennumber(100);
evennumber(45);

function calculate(){
    document.write("<h3>Calculation</h3>");
    let value1 = 10;
let value2 = 4;
let sum = value1 + value2;
let sub = value1 - value2;
let mul = value1 * value2;
let div = value1 / value2;
let rem = value1 % value2;
let exp = value1 ** value2;

document.write("The value1 is: "+value1+"<br>");
document.write("The value2 is: "+value2+"<br>");
document.write("The addition of value1 and value2 is: "+sum+"<br>");
document.write("The subtraction of value1 and value2 is: "+sub+"<br>");
document.write("The product of value1 and value2 is: "+mul+"<br>");
document.write("The division of value1 and value2 is: "+div+"<br>");
document.write("The remainder is: "+rem+"<br>");
document.write("The exponential of value1 and value2 is: "+exp+"<br>");
value1++;
document.write("current value of value1 is: "+value1+"<br>");
value2--;
document.write("current value of value2 is: "+value2+"<br>");
}
calculate();
calculate();

function cal(value1, value2){
document.write("<h3>Calculation Parameterized Function</h3>");
let sum = value1 + value2;
let sub = value1 - value2;
let mul = value1 * value2;
let div = value1 / value2;
let rem = value1 % value2;
let exp = value1 ** value2;

document.write("The value1 is: "+value1+"<br>");
document.write("The value2 is: "+value2+"<br>");
document.write("The addition of value1 and value2 is: "+sum+"<br>");
document.write("The subtraction of value1 and value2 is: "+sub+"<br>");
document.write("The product of value1 and value2 is: "+mul+"<br>");
document.write("The division of value1 and value2 is: "+div+"<br>");
document.write("The remainder is: "+rem+"<br>");
document.write("The exponential of value1 and value2 is: "+exp+"<br>");
value1++;
document.write("current value of value1 is: "+value1+"<br>");
value2--;
document.write("current value of value2 is: "+value2+"<br>");
}

cal(20,5);
cal(45,3);

document.write("<h2>Functions with Return type</h2>");
function add(){
    let x = 4;
    let y = 10;
    let add = x+y;
    document.write("The value of x is: "+x+"<br>");
    document.write("The value of y is: "+y+"<br>");
    return (add);
}

let result = add();
document.write(result);