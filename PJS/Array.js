//Array Method 1
let arr=[24,78,65,90,11,89,456];
document.write(arr+"<br>");
document.write(arr[1]+"<br>");
document.write(arr[5]+"<br>");
document.write("The current length of the array "+arr.length+"<br>");
document.write("<h2>Print Array Using Loop</h2>");
for(i=0;i<arr.length;i++){
    document.write(arr[i]+"<br>");
}
arr[7]=24;       //adding new value in array
arr[2]="PJS";
document.write(arr+"<br>");      //change the value in array
document.write("The current length of the array "+arr.length+"<br>");

//Array Method 2
let first= new Array();
first[0]="Username";
first[1]="Designation";
document.write(first+"<br>"); 

//Array built-in Methods

//convert array into string
document.write("<h2>Array Built-in Funtions/Methods</h2>");
document.write("<h3>tostring()</h3>");

let a=arr.toString();
document.write(a+"<br>");
document.write(typeof a+"<br>");

//join method
document.write("<h3>join()</h3>");
let b=arr.join(" - ");
document.write(b+"<br>");

//pop method
document.write("<h3>pop()</h3>");
let c=arr.pop();
document.write(arr+"<br>");
document.write(c+"<br>");

//push method
document.write("<h3>push()</h3>");
arr.push(45);
document.write(arr+"<br>");

//sort method
document.write("<h3>sort()</h3>");
let d=arr.sort();
document.write(d+"<br>");

//reverse method/ sort in descending order
document.write("<h3>reverse()</h3>");
let e=d.reverse();
document.write(e+"<br>");







