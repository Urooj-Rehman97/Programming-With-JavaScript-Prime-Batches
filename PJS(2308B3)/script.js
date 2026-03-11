//Array
//Single Dimensional Array
document.write("<h1>Array</h1>");
document.write("<h2>Single Dimensional Array</h2>");
let ary=[" Git", " XML & JSON", " PJS", " MySQL", " Php", " Asp.net"];
document.write(ary+"<br>");
document.write(ary[2]);
document.write("<h3>Displaying Array using loop</h3>");
for(i=0; i<ary.length; i++){
    document.write(ary[i]+"<br>");
}
document.write("The Length of array is: "+ary.length);
ary[6]="Laravel";
document.write(ary+"<br>");
ary[1]=" Bootstrap & JQuery";
document.write(ary+"<br>");

let records= new Array();
records[0]="Urooj Rehman";
document.write(records+"<br>");


//Array Built-in Methods
//Concat Method
document.write("<h2>Array Built-in Methods</h2>");
document.write("<h3>Concat() Method</h3>");
var emp_id=[123, 56,89, 34,789];
var a= emp_id.concat(ary);
document.write(a+"<br>");

//Pop Method
document.write("<h3>Pop() Method</h3>");
var b=ary.pop();
document.write(ary+"<br>");
document.write(b+"<br>");

//Push Method
ary.push("C#");
document.write(ary+"<br>");

//Join Method
document.write("<h3>Join() Method</h3>");
var c=ary.join("<br>");
document.write(c+"<br>");

//Multidimensional Array

document.write("<h2>Multi-Diomensional Array</h2>");
let info= new Array();
info[0]=["Maheen", 17, "DISM", "PJS"];
info[1]=["Asra", 18, "DISM", "PJS"];
info[2]=["Nabiha", 17, "DISM", "PJS"];
info[3]=["Aena", 19, "DISM", "PJS"];

document.write(info+"<br>");
document.write("<br><br><br>");

document.write("<table border=1; cellspacing=0; cellpadding=20px>");
for(k=0; k<info.length; k++){
    document.write("<tr>")

    for(l=0; l<4; l++){
        document.write("<td>"+info[k][l]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>")

document.write("<h1>Functions</h1>");
document.write("<h2>Functions without Parameter</h2>");
function evenNumber(){
    document.write("<h2>Check the given number</h2>")
    let num=79;
    if(num%2==0){
        document.write("The given number is Even Number");
    }else{
        document.write("The given number is not an Even Number");

    }
}

evenNumber();
//Array
//Single Dimensional Array
document.write("<h1>Array</h1>");
document.write("<h2>Single Dimensional Array</h2>");
let ary=[" Git", " XML & JSON", " PJS", " MySQL", " Php", " Asp.net"];
document.write(ary+"<br>");
document.write(ary[2]);
document.write("<h3>Displaying Array using loop</h3>");
for(i=0; i<ary.length; i++){
    document.write(ary[i]+"<br>");
}
document.write("The Length of array is: "+ary.length);
ary[6]="Laravel";
document.write(ary+"<br>");
ary[1]=" Bootstrap & JQuery";
document.write(ary+"<br>");

let records= new Array();
records[0]="Urooj Rehman";
document.write(records+"<br>");


//Array Built-in Methods
//Concat Method
document.write("<h2>Array Built-in Methods</h2>");
document.write("<h3>Concat() Method</h3>");
let emp_id=[123, 56,89, 34,789];
let a= emp_id.concat(ary);
document.write(a+"<br>");

//Pop Method
document.write("<h3>Pop() Method</h3>");
let b=ary.pop();
document.write(ary+"<br>");
document.write(b+"<br>");

//Push Method
ary.push("C#");
document.write(ary+"<br>");

//Join Method
document.write("<h3>Join() Method</h3>");
let c=ary.join("<br>");
document.write(c+"<br>");

//Multidimensional Array

document.write("<h2>Multi-Diomensional Array</h2>");
let info= new Array();
info[0]=["Maheen", 17, "DISM", "PJS"];
info[1]=["Asra", 18, "DISM", "PJS"];
info[2]=["Nabiha", 17, "DISM", "PJS"];
info[3]=["Aena", 19, "DISM", "PJS"];

document.write(info+"<br>");
document.write("<br><br><br>");

document.write("<table border=1; cellspacing=0; cellpadding=20px>");
for(k=0; k<info.length; k++){
    document.write("<tr>")

    for(l=0; l<4; l++){
        document.write("<td>"+info[k][l]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>")

//Functions with Parameter
evenNumber();
document.write("<h2>Functions with Parameter</h2>");

// function oddNumber(value){
//     document.write("<h2>Check the given number</h2>")
//     let value;
//     if(value%2!=0){
//         document.write("The given number is Odd Number");
//     }else{
//         document.write("The given number is not a Odd Number");

//     }
// }
// oddNumber(56);
 
function oddNum(num2){
 document.write("<h2>Check the given number</h2>");
 if(num2%2!=0){
    document.write("The given number is odd Number");
 }
 else{
    document.write("The given number is not an odd number");
 }
}
oddNum(67);

oddNum(90);
oddNum(121);

//function with return type

document.write("<h2>Functions with Return type</h2>");
// let x=56;
// let y=23;

function sub(x,y){
    result =x-y;
    document.write("The value of x is: "+x+"<br>");
    document.write("The value of y is: "+y+"<br>");
    return result;
}
let z=sub(10,8);
document.write(z);

//Loops
//While Loop
document.write("<h1>Loops in JavaScript</h1>");
document.write("<h2>While Loop</h2>");
let i=0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}

//do-while Loop
document.write("<h2>Do-While Loop</h2>")
    let j=10;
    do{
        document.write(j+"<br>");
        j--;
    }while(j>=0)

//for loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10; k++){
    document.write(k+"<br>");
}

//Even Number
document.write("<h3>Print even Number Using For Loop</h3>")
for(num=0; num<=20; num++){
    if(num%2==0){
        document.write(num+"<br>");
    }
}
document.write("<h3>Print odd Number Using For Loop</h3>")
for(number=0; number<=20; number++){
    if(number%2!=0){
        document.write(number+"<br>");
    }
}
function calculation(){
    let git=parseInt(document.getElementById("mark1").value);
    let xml=parseInt(document.getElementById("mark2").value);
    let pjs=parseInt(document.getElementById("mark3").value);
    let sql=parseInt(document.getElementById("mark4").value);
    let php=parseInt(document.getElementById("mark5").value);
    let obt=git+xml+pjs+sql+php;
    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Enter Valid Marks");
    }
    else{
        document.getElementById("obtain").innerText=obt;
        let per=obt/500*100;
        document.getElementById("per").innerText=per;
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML="<span style='color:green;'>A-one Grade</span>"
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerHTML="<span style='color:green;'>A Grade</span>"
        } else if(per>=60 && per<70){
            document.getElementById("grade").innerText="B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText="C Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerText="D Grade";
        }else{
            document.getElementById("grade").innerHTML="<span style='color:red;'>F</span>";

        }
        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML="<span style='color:red;'>Fail</span>";
        }else{
            document.getElementById("remarks").innerHTML="<span style='color:green;'>Pass</span>";
        }
    }
}
//Variables
// var a ; variable decelaration
// a= 34;   Value assign
var a= 34;
document.write(a+"<br>");
document.write(typeof a+"<br>");
a="Programming with JavaScript";
document.write(a+"<br>");
document.write(a+"<br>");
document.write(typeof a+"<br>");
var a=true;
document.write(a+"<br>");
document.write(typeof a+"<br>");

//Let type variable
document.write("<h2>Let Type Variable</h2>");
let b=56;
document.write(b+"<br>");
document.write(typeof b+"<br>");
b="PJS";
document.write(b+"<br>");
document.write(typeof b+"<br>");

//const type variable
document.write("<h2>Const Type Variable</h2>");
const c=78;
document.write(c+"<br>");
document.write(typeof c+"<br>");
// c=90;
// document.write(c+"<br>");
// document.write(typeof c+"<br>");


//Datatypes
document.write("<h1>Datatypes</h1>")
let num=56;                     //Number type
let num2=34.9;                  //Number type
let str="Urooj Rehman";         //String type
let str2="90";                  //string type
let boolean= true;              //Boolean type
let un;                         //undefined
document.write("The type of num is "+ typeof num+"<br>");
document.write("The type of num2 is "+ typeof num2+"<br>");
document.write("The type of str is "+ typeof str+"<br>");
document.write("The type of str2 is "+ typeof str2+"<br>");
document.write("The type of boolean is "+ typeof boolean+"<br>");
document.write("The type of un is "+ typeof un+"<br>");














