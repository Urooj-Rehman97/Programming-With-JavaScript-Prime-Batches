//Operators
//Arithmetic Operators
document.write("<h1>Operators</h1>");
document.write("<h2>Arithmetic Operators</h2>");
let x= 24;
let y=10;
let add=x+y;
let sub=x-y;
let mul=x*y;
let div=x/y;
let rem=x%y;
document.write("The value of x :"+x+"<br>");
document.write("The value of y :"+y+"<br>");
document.write("The addition of x and y is "+add+"<br>");
document.write(`The addition of x and y is ${add} <br>`);
document.write(`The subtraction of x and y is ${sub} <br>`);
document.write(`The product of x and y is ${mul} <br>`);
document.write(`The division of x and y is ${div} <br>`);
document.write(`The remainder of x and y is ${rem} <br>`);

//Relational Operators

document.write("<h2>Relational Operators</h2>");
let first=78;
let second="78";
if(first==second){
    document.write("First is equal to second<br>");
}
first=34;
second=89;
if(first!=second){
    document.write("first is not equal to second<br>");
}
first="urooj";
second="urooj";
if(first===second){
    document.write("first is strick equal to second<br>");
}
else{
    document.write("first is strick not equal to second<br>")
}


//Logical Operators
document.write("<h2>Logical AND Operators</h2>");
let age=prompt("Enter Your Age: ");
if(age>=10 && age<18){
    document.write("Sorry You are too young");
}else if(age>=18 && age <=30){
    document.write("Yes, You are Eligible");
}else if(age>30 && age<=45){
    document.write("Sorry You are old");
}else{
    document.write("Sorry You are Ineligible");
}
document.write("<h2>Logical OR Operators</h2>");

let a=45;
let b=56;
let c=89;
let d=67;
let e=34;
if(a<40 || b<40 || c<40 || d<40 || e<40){
        document.write("You are Fail");
}
else{
    document.write("you are Pass");
}

//Ternary Operator
document.write("<h2>Ternary Operator</h2>");
let user=(age>18)?"Yes you can drive":"No, you can't drive";
document.write(user);

//Assignment Operators
document.write("<h2>Assignment Operators</h2>");
let num=10;
document.write(`The value of num is: ${num}<br>`);
num +=6;
document.write(`The value of num is: ${num}<br>`);
num-=8;
document.write(`The value of num is: ${num}<br>`);
num *=4;
document.write(`The value of num is: ${num}<br>`);
num/=4;
document.write(`The value of num is: ${num}<br>`);
num%=2;
document.write(`The value of num is: ${num}<br>`);







