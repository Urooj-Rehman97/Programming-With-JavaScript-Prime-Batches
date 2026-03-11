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