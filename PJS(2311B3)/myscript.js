//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b1 = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c1= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num1 = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str1 = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean1 = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days1= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days1){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

// Operators
document.write("<h1>Operators in Javascript</h1>");
document.write("<h2>Arithmetic Operators</h2>");
let value11 = 10;
let value21 = 4;
let sum1 = value1 + value2;
let sub2 = value1 - value2;
let mul1 = value1 * value2;
let div1 = value1 / value2;
let rem1 = value1 % value2;
let exp1 = value1 ** value2;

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
let x1 = 12;
let y1 = "12";
if(x==y){
    document.write("The value of x is equal to value of y");
}
else{
    document.write("The value of x is not equal to value of y");
}

//Assignment Operators
document.write("<h2>Assignment Operators</h2>");
let number1=10;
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
let sub4 = 43;
let sub5 = 89;
let sub6 = 56;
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
let result3 = (sub1>sub2)?"given condition is true":"given condition is false";
document.write(result);


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result4 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value2 = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr2 = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students2 = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages2 = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b3 = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c3= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num3 = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str3 = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean3 = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days3= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

// Operators
document.write("<h1>Operators in Javascript</h1>");
document.write("<h2>Arithmetic Operators</h2>");
let value12 = 10;
let value22 = 4;
let sum2 = value1 + value2;
let sub8= value1 - value2;
let mul2 = value1 * value2;
let div2 = value1 / value2;
let rem2 = value1 % value2;
let exp2 = value1 ** value2;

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
let x3 = 12;
let y3 = "12";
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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result1 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");


//Print command
document.write("<h1>JavaScript Basic Syntax</h1>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");
document.write("Hello world<br>");

//Variables 
//Var type variable
document.write("<h2>Variables in JavaScript</h2>");
document.write("<h3>Var type Variables</h3>");
var a = 23;
document.write("The value of a is: "+a+"<br>");
a = "Urooj Rehman";
document.write("Now The value of a is: "+a+"<br>");
var a = true;
document.write("The value of a is: "+a+"<br>");

//let type variable
document.write("<h3>Let type Variables</h3>");
let b = 57;
document.write("The value of b is: "+b+"<br>");

b= "Faculty Member";
document.write("Now The value of b is: "+b+"<br>");
// let b ="Programming with Javascript";

//Const type variable
document.write("<h3>const type Variables</h3>");
const c= 34;
document.write("The value of c is: "+c+"<br>");

// c = 78;
// document.write("Now The value of c is: "+c+"<br>");


//Datatypes in Javascript
document.write("<h2>Datatypes in JavaScript</h2>");
let num = 34;
document.write("The value of num is: "+num+" and the type of variable num is: "+typeof(num)+"<br>");

let str = "Programming with JavaScript";
document.write("The value of str is: "+str+" and the type of variable str is: "+typeof(str)+"<br>");

let boolean = true;
document.write("The value of boolean is: "+boolean+" and the type of variable boolean is: "+typeof(boolean)+"<br>");

let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}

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


function calculation(){
    let git = parseInt(document.getElementById("mark1").value);
    let xml = parseInt(document.getElementById("mark2").value);
    let pjs = parseInt(document.getElementById("mark3").value);
    let sql = parseInt(document.getElementById("mark4").value);
    let php = parseInt(document.getElementById("mark5").value);

    let obt = git+xml+pjs+sql+php;

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){

        alert("Enter valid marks");
    }else{
        document.getElementById("obt").innerText = obt;
        let per = (obt/500)*100;
        document.getElementById("per").innerText = per+"%";
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText = "A-Grade";
        }else if(per>60 && per<70){
            document.getElementById("grade").innerText = "B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText = "C-Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerHTML = "<span style='color:red'>D-Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F-Grade</span>";

        }

        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML = "<span style='color:red'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green;'>PASS</span>";

        }

    }
}

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do while loop
document.write("<h2>Do While Loop</h2>");
let j=10;
do{
    document.write(j+". Programming with JavaScript<br>");
    j--;
}while(j<1);

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write("Hello World<br>");
}

//Even Number
document.write("<h3>Even Number Program</h3>");
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+"<br>");
    }
}
document.write("<h3>Odd Number Program</h3>");
for(m=0;m<=20; m++){
    if(m%2!=0){
        document.write(m+"<br>");
    }
}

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

let result2 = add();
document.write(result);
//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value1 = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr1 = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students1 = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages1 = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");



