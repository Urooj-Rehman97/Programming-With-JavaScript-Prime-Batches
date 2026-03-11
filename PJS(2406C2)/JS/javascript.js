//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");
//functions
//Functions without parameter

document.write("<h1>Functions</h1>");


function check_num(){
    document.write("<h2>Functions without Parameter</h2>");
    let num = 28;
    if(num>30){
        document.write("Number is Greater than 30<br>");
    }else{
        document.write("Number is less than 30");
    }
}

check_num();
// check_num();
// check_num();
// check_num();

function check_num1(num1){
    document.write("<h2>Functions with Parameter</h2>");

    if(num1>30){
        document.write(num1+" Number is Greater than 30<br>");
    }else{
        document.write(num1+ " Number is less than 30");
    }
}

check_num1(45);
check_num1(20);
check_num1(56);

function add(x,y){
    document.write("<h2>Functions with Return type</h2>");
    document.write("Value of x is: "+x+"<br>");
    document.write("Value of y is: "+y+"<br>");
    let sum = x+y;
    return sum;
}

let result = add(10,34);
document.write("Addition of given number is: "+result);
    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

//Loops
//While Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
let i = 0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do While Loop</h2>");
let j = 10;
do{
    document.write(j+"<br>");
    j--;

}while(j>0);

//for Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//even numbers
document.write("<h3>Display Even Numbers using Loop</h3>");
for(num = 0; num<=20; num++){
    if(num%2 == 0){
        document.write(num+"<br>");
    }
}

function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}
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


document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}

document.write("<h1>Variables in JS</h1>");
let greet = "Hello World";
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
greet = "Hello Sir!";

document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");
document.write(greet+"<br>");