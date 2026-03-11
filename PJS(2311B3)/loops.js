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
