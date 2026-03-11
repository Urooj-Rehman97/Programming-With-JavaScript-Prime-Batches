//While Loop
document.write("<hLoops</h1>");
document.write("<h2>While Loop</h2>");
let i=1;
while(i<=10){
    document.write(i+") PJS<br>");
    i++
}
//Do-While Loop
document.write("<h2>Do-While Loop</h2>");
let j=10;
do{
    document.write(j+") XML & JSON<br>");
    j--
}while(j>=1);
//For Loop
document.write("<h2>For Loop</h2>");
for(k=0; k<=10;k++){
    document.write(k+"<br>");
}
//Even Number and odd Number
document.write("<h2>Even Numbers</h2>")
for(l=0; l<=20; l++){
    if(l%2==0){
        document.write(l+") Even Number<br>");
    }else{
        document.write(l+") Odd Number<br>");

    }
}
//Check given number is divisible by 2 and 10
document.write("<h2>Check divisibility of given number</h2>")
var num=prompt("Enter any number: ");
document.write("The number given by user is: "+num+"<br>");
if(num%2==0&&num%10==0){
    document.write("The Given number is divisible by both 2 and 10");
}
else{
    document.write("The Given number is not divisible by both 2 and 10");

}
