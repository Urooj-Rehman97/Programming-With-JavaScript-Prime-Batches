// Operators
document.write("<h1>Operators in Javascript</h1>");
document.write("<h2>Arithmetic Operators</h2>");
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

//Relational Operators
document.write("<h2>Relational Operators</h2>");
let x = 12;
let y = "12";
if(x==y){
    document.write("The value of x is equal to value of y");
}
else{
    document.write("The value of x is not equal to value of y");
}

//Assignment Operators
document.write("<h2>Assignment Operators</h2>");
let number=10;
document.write("The value of variable number is: "+number+"<br>");
number+=5;
document.write("Now The value of variable number is: "+number+"<br>");
number-=7;
document.write("The value of variable number is: "+number+"<br>");
number*=2;
document.write("The value of variable number is: "+number+"<br>");
number/=4;
document.write("The value of variable number is: "+number+"<br>");
number%=3;
document.write("The value of variable number is: "+number+"<br>");

//Logical Operators
document.write("<h2>Logical Operators</h2>");
document.write("<h3>Logical AND</h3>");
per = prompt("Enter Your Percentage: ");
if(per>=80 && per<=100){
    document.write("Your percentage is: "+per+" your grade is A-One");
}else if(per>=70 && per<=79){
    document.write("Your percentage is: "+per+" your grade is A");

}else if(per>=60 && per<=69){
    document.write("Your percentage is: "+per+" your grade is B");

}else if(per>=50 && per<=59){
    document.write("Your percentage is: "+per+" your grade is C");

}else if(per>=40 && per<=49){
    document.write("Your percentage is: "+per+" your grade is D");

}else{
    document.write("Your percentage is: "+per+" you are fail");

}
document.write("<h3>Logical OR</h3>");
let sub1 = 43;
let sub2 = 89;
let sub3 = 56;
if(sub1<40 || sub2<40 || sub3<40){
    document.write("You are fail in exam");
}else{
    document.write("You are Pass in exam");
}
document.write("<h3>Logical NOT</h3>");
if(!(sub1 < sub2)){
    document.write("subject1 marks is lessthan subject2 marks");
}else{
    document.write("subject1 marks is greaterthan subject2 marks");

}
document.write("<h2>Ternary Operator</h2>");
let result = (sub1>sub2)?"given condition is true":"given condition is false";
document.write(result);


