//variables
document.write("Hello World<br>");
var a= 34;
document.write(a+"<br>");
 var a="Urooj Rehman";
document.write(a+"<br>");
// Let type
let b="Programming with JavaScript";
document.write(b+"<br>");
 b="DISM";
document.write(b+"<br>");
//Const type
const c=56;
document.write(c+"<br>");
var i=34;                //number type
var j="Programming with PJS";         //string type
var k= true;                     //boolean type
var l= null;                //null type
var m;
var n="34";
document.write("Type of i: "+typeof i+"<br>");
document.write("Type of j: "+typeof j+"<br>");
document.write("Type of k: "+typeof k+"<br>");
document.write("Type of l: "+typeof l+"<br>");
document.write("Type of m: "+typeof m+"<br>");
document.write("Type of n: "+typeof n+"<br>");
// c="PJS";
// document.write(c+"<br>");
//Operators
//Arithmetic Operators
document.write("<h1>Operators</h1>");
document.write("<h2>Arithmetic Operators</h2>");
var first=23;
var second= 10;
var add= first+second;
var sub= first-second;
var mul= first*second;
var div= first/second;
var rem=first%second;
document.write("The first value is: "+first+"<br>");
document.write("The second value is: "+second+"<br>");
document.write("The addition of first and second value is: "+add+"<br>");
document.write("The subtraction of first and second value is: "+sub+"<br>");
document.write("The multiplication of first and second value is: "+mul+"<br>");
document.write("The division of first and second value is: "+div+"<br>");
document.write("The remainder is: "+rem+"<br>");
//Assignment Operators
document.write("<h2>Assignment Operators</h2>");
var num=5;
document.write("The value of num is: "+num+"<br>");
num+=6;
document.write("The value of num is: "+num+"<br>");
num-=10;
document.write("The value of num is: "+num+"<br>");
num*=16;
document.write("The value of num is: "+num+"<br>");
num/=8;
document.write("The value of num is: "+num+"<br>");
num%=3;
document.write("The value of num is: "+num+"<br>");
//Relational Operator
document.write("<h2>Relational Operators</h2>");
var value1=34;
var value2="34";
if(value1>=value2){
    document.write("Value1 is equal to value2");
}else{
    document.write("Value1 is not greaterthan to value2");

}
document.write("<h2>Logical Operators</h2>");
let pehla= 47;
if(pehla>=45&&pehla<=55){
    document.write("Too Old<br>");
}
let dusra= 56;
if(dusra>=60||dusra<=100){
    document.write("Oho");
}
//Ternary Operator
document.write("<h2>Ternary Operator</h2>");

let per=60;
(per>=80)? document.write("A-one Grade<br>"): document.write("Invalid<br>");
age=29;
var age=(age>18)?"Yes you can drive": "NO, You cannot drive";
document.write(age);





