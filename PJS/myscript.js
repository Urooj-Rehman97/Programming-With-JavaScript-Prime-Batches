//Variables
document.write("Hello World<br>");
var a="Urooj Rehman";
document.write(a+"<br>");
document.write("Welcome " + a+"<br>");
document.write(a+" "+a+"<br>");
var a=27;
document.write(a+"<br>");
//let Variable
let b="Programming with JavaScript";
document.write(b+"<br>");
b="DISM";
document.write(b+"<br>");
//const variable
const c=34;
document.write(c+"<br>");
// c="Hello";
// document.write(c+"<br>");
//Datatypes
var x=56;                //number type
var y=46.9;              //number type
var name="Urooj Rehman";        //String type
var digit="23456";                 //String type
var z=true;                     //boolean
var i=null;                     //null type
var k;                          //undefined
var ary=[23, "PJS", true, 234 ];              //array type
var record={
    name:"Urooj Rehman",
    destination: "Faculty Member"             //Object type
};   
document.write(record+"<br>");
document.write(record.name+" / "+record.destination+"<br>");  
document.write("type of x: "+typeof x+"<br>");
document.write("type of y: "+typeof y+"<br>");
document.write("type of name: "+typeof name+"<br>");
document.write("type of digit: "+typeof digit+"<br>");
document.write("type of ary: "+typeof ary+"<br>");
document.write("<h1>Arithmetic Operator</h1>");
var first= 12;
var second = 23;
var sum= first + second;
var sub= first - second;
var mul =first * second;
var div= first / second;
var rem= first % second;
document.write("The First value is: "+first+"<br>");
document.write("The second value is: "+second+"<br>");
document.write("The addition of first and Second value is: "+sum+"<br>");
document.write("The subtraction of first and Second value is: "+sub+"<br>");
document.write("The multiplication of first and Second value is: "+mul+"<br>");
document.write("The division of first and Second value is: "+div+"<br>");
document.write("The remainder of first and Second value is: "+rem+"<br>");
//Relational Operators
document.write("<h1>Arithmetic Operator</h1>");
var value1= "56";
var value2= 56;
if(value1!==value2){
    document.write("value1 is equals to value2<br>");
}else {
    document.write("Value1 is not equal to value2");
}
//Logical Operators with if-else if
document.write("<h1>Logical Operator</h1>");
var age=prompt("Enter your age: ");
if(age>=10 && age<=17){
    document.write("You are not Eligible");
}else if(age>=18 && age<=30){
     document.write("Yes, You are Eligible");
}else{
    document.write("You are too old");
}
//Ternary Operator
let num=50;
let result=(num>40)?"Yes you can register":"No, you cannot register";
document.write("<h1>Ternary Operator</h1>");
document.write(result);

//Switch Case
document.write("<h1>Switch Case</h1>");
var Fruit=prompt("Enter your favourite Fruit :");
switch(Fruit){
    case "Apple": case "apple":
        document.write("Red in Colour");
        break;
    case "Mango": case "mango":
        document.write("Yellow in Colour");
        break;
    case "Cherry": case "cherry":
        document.write("Red in Colour");
        break;
    default:
        document.write("Enter valid value");
}






