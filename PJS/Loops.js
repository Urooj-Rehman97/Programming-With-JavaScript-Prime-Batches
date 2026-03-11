//while Loop
document.write("<h1>Loops</h1>");
document.write("<h2>While Loop</h2>");
var i=0;
while(i<=10){
    document.write(i+"<br>");
    i++;
}
//Do-While Loop
document.write("<h2>Do-While Loop</h2>");
let j=10;
do{
    document.write("Programming With JavaScript<br>");
    j--;
}while(j>=1);
//For Loop
document.write("<h2>For Loop</h2>");
for(k=0;k<=10;k++){
    document.write(k+") JavaScript<br>");
}
//Even Number
document.write("<h2>Even Numbers</h2>");

for(num=0;num<=20;num++){
    if(num%2==0){
        document.write(num+") Even<br>");
    }
    else{
        document.write(num+") Odd<br>");
    }
}
//Divisible by 2 and 10
document.write("<h2>Check divisibility</h2>");
let number=prompt("Enter any Number: ");
if(number%2==0 && number%10==0){
    document.write("The Given number "+number+ " is divisible by 2 and 10"+"<br>");
}
else{
    document.write("The Given number "+number+ " is not divisible by 2 and 10"+"<br>");

}