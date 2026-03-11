//Operators
//Arithmetic Operators
document.write("<h1>Operators</h1>");
document.write("<h2>Arithmetic Operators</h2>");
// document.write(4+5);
let a = 12;
let b = 7;
// document.write(a+b);
let sum = a + b;
let sub = a - b;
let mul = a * b;
let div = a / b;
let rem = a % b;
let exp = a ** b;
document.write("Value of a: "+a+"<br>");
document.write("Value of b: "+b+"<br>");
// document.write(`Value of a: ${a}<br>`);
document.write("Addition: "+sum+"<br>");
document.write("Subtraction: "+sub+"<br>");
document.write("Multiplication: "+mul+"<br>");
document.write("Division: "+div+"<br>");
document.write("Remainder: "+rem+"<br>");
document.write("Exponential: "+exp+"<br>");

//Unary Operators
document.write("<h2>Unary Operators</h2>");
let value = 10;
document.write("Given Value is: "+value+"<br>");
value++;
document.write("Now Given Value is: "+value+"<br>");
value--;
document.write("Now Given Value is: "+value+"<br>");

//Relational Operators/ Comparison Operators
document.write("<h2>Relational/Comparison Operators</h2>");

let x = 23;
// let y = 23;
let y="23";

//equals to
// if(x == y){
//     document.write("x is equals to y<br>");
// }else{
//     document.write("x is not equals to y<br>");
// }

//strick equal
if(x === y){
    document.write("x is strickly equals to y<br>");
}else{
    document.write("x is not strickly equals to y<br>");
}


// if(x !== y){
//     document.write("x is not strickly equals to y<br>");
// }else{
//     document.write("x is strickly equals to y<br>");
// }

//Assignment Operators
document.write("<h2>Assignment Operators</h2>");
let num = 10;
document.write("Value of num is: "+num+"<br>");
num+=7;
document.write("Now Value of num is: "+num+"<br>");
num-=5;
document.write("Now Value of num is: "+num+"<br>");
num*=2;
document.write("Now Value of num is: "+num+"<br>");
num/=4;
document.write("Now Value of num is: "+num+"<br>");
num%=3;
document.write("Now Value of num is: "+num+"<br>");

//Logical Operators
document.write("<h2>Logical Operators</h2>");
document.write("<h3>Logical AND</h3>");
let age = prompt("Enter your age: ");
if(age>=18 && age<=30){
    document.write("You are Eligible for this job<br>");
}else{
    document.write("You are not eligible for this job<br>");
}
document.write("<h3>Logical OR</h3>");

let mark1 = 34;
let mark2 = 67;
if(mark1 < 40 || mark2 < 40){
    document.write("You are fail<br>");
}else{
    document.write("Congratulations! You are Qualified..<br>");
}

document.write("<h3>Logical NOT</h3>");
if(!(mark1>40)){
    document.write("You are pass");
}

//if else if
document.write("<h2>Conditional Statement If else if</h2>");
if(age<18){
    document.write("You are too young")
}else if(age>=18 && age<=30){
    document.write("You are Eligible")
}else {
    document.write("Sorry! You are overage");
}

// check divisibility
document.write("<h2>Check Divisibility</h2>");
let number = prompt("Enter any number:");
if(number%5 == 0){
    document.write("Given number is divisible by 5");
}else{
    document.write("Given Number is: "+number+" Given number is not divisible by 5");
}


