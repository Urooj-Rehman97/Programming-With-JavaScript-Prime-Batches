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