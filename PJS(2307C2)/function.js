//Functions
//Functions without Parameter
document.write("<h1>Functions</h1>");
document.write("<h2>Functions without Parameter</h2>");
function even(){
    let num = 30;
    for(i=0;i<=num;i++){
        if(i%2==0){
            document.write(i+"<br>");
        }
    }
}
// even();
// even();
document.write("<h2>Functions with Parameter</h2>");

function odd(value){
    for(j=0;j<=value;j++){
        if(j%2!=0){
            document.write(j+"<br>");
        }
    }
}
odd(100);
document.write("<h2>Again Calling</h2>");
odd(50);