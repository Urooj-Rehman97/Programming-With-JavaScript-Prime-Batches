//Array Method 1
let score=[78,98,67,45,90,78];
document.write(score+"<br>");
document.write("Length of Array is: "+score.length+"<br>");
score[2]=99;      //Change the value of array
document.write(score+"<br>");
document.write(score[6]+"<br>");
score[6]=100;
document.write(score+"<br>");


//Array Method 2
let info= new Array();
info[0]="Urooj Rehman";
info[1]=27;
info[2]="Faculty Member";
info[3]="Post Graduated";
document.write(info+"<br>");
document.write("<h2>Print Array Using Loop</h2>");
for(i=0;i<info.length;i++){
    document.write(info[i]+"<br>");
}

//Array Built-in Methods
document.write("<h1>Array Built-in Methods</h1>");
document.write("<h2>Convert Array into String</h2>");


//tostring
let a=info.toString();
document.write(a+"<br>");


//join
document.write("<h2>Join Method</h2>");

let b=info.join(" - ");
document.write(b+"<br>");

//Pop 
document.write("<h2>Pop Method</h2>");
let c= score.pop();
document.write(score+"<br>");
document.write("the deleted value is:"+c+"<br>");


//Push
document.write("<h2>Push Method</h2>");
let d= score.push(76);
document.write(score+"<br>");
document.write("the new value is:"+d+"<br>");








