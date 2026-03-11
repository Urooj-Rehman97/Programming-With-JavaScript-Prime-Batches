//Functions
//Functions without Parameter
document.write("<h1>Functions</h1>");
document.write("<h2>Functions without Parameter</h2>");
function odd(){
    document.write("<h3>Odd Number 1-50</h3>");
    let num=50;
    for(i=0;i<=num;i++){
        if(i%2!=0){
            document.write(i+"<br>");
        }
    }
}
odd();
document.write("Hello World<br>");
var a="Urooj Rehman";
document.write(a+"<br>");
document.write("Welcome " + a+"<br>");
document.write(a+" "+a+"<br>");
odd();
//Functions with Parameter
document.write("<h1>Functions</h1>");
document.write("<h2>Functions with Parameter</h2>");
function check(value){
    document.write("<h3>Display Odd Numbers</h3>");
    for(i=0;i<=value;i++){
        if(i%2!=0){
            document.write(i+"<br>");
        }
    }
}
check(100);
document.write("Hello World<br>");
var a="Urooj Rehman";
document.write(a+"<br>");
document.write("Welcome " + a+"<br>");
document.write(a+" "+a+"<br>");
check(10);
odd();

//Return type function
function add(){
    let a=8;
    let b=10;
    let sum = a+b;
     document.write("The value of a and b: "+a+" "+b+"<br>");
     return sum;
}
let result=add();
document.write(result);