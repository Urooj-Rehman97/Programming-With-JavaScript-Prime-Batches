//Array
//Single Dimension Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimension Array</h2>");
let arr = [12,56,89,45,18,34,78];
document.write(arr);
document.write("<br>");
document.write(arr[2]);

//resigning array value
// arr[2]= "abc";
document.write("<h3>Display single dimension Array using Loop</h3>");
for(i=0; i<arr.length; i++){
    document.write(arr[i]+"<br>");
}


//declare blank array
let age = new Array();
//assign values
age[0]= 23;
age[1]= 28;

//Array Methods
document.write("<h3>Array Built_in Methods</h3>");
//sort
document.write("<h4>Sort method</h4>");
arr.sort();
document.write(arr);

//reverse
document.write("<h4>Reverse method</h4>");
arr.reverse();
document.write(arr);

let info = ["Abc", 23, "2406C2", "DISM", true];

//concat
document.write("<h4>Concat method</h4>");

let newarr = arr.concat(age,info);
document.write(newarr);

//join
document.write("<h4>Join Method</h4>");

let a = info.join(" / ");
document.write(a);

//push
document.write("<h4>Push Method</h4>");
arr.push(100);
document.write(arr);

//pop
document.write("<h4>Pop Method</h4>");
let del = arr.pop();
document.write(arr);
document.write("<br>");

document.write("Deleted value is: "+del+"<br>");


//Multidimensional Array

document.write("<h2>Multi Dimensional Array</h2>");
let records = [
    ["Zaid", 20, "2406C2", "DISM"],
    ["Hassan", 22, "2406C2", "DISM"],
    ["Ali Hassan", 18, "2406C2", "DISM"]
];
let count = records[0].length;
document.write(records+"<br>");
document.write(records[0]+"<br>");
document.write(records[0][0]);

document.write("<h3>Display multi dimension Array using Loop</h3>");
// for(j=0; j<records.length; j++){
//     for(k=0; k<count; k++){
//         document.write(records[j][k]+" ");
//     }
//     document.write("<br>");
// }
document.write("<table border='1' cellspacing='0' cellpadding='10px'>");
document.write("<tr>");
document.write("<th>Student Name</th><th>Age</th><th>BatchCode</th><th>Semester</th>");
document.write("</tr>");

for(j=0; j<records.length; j++){
    document.write("<tr>");

    for(k=0; k<count; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

//for in Loop
document.write("<h3>Display Single dimensional Array using For-in Loop</h3>");
for(let num in info){
    document.write(info[num]+"<br>");
}

document.write("<h3>Display Multi dimensional Array using For-in Loop</h3>");
for(let m in records){
    for(let n in records[0]){
        document.write(records[m][n]+" ");
    }
    document.write("<br>");
}

