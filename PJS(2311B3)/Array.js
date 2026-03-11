//Array in JavaScript
//Single Dimensional Array
document.write("<h1>Array in JavaScript</h1>");
document.write("<h2>Single Dimensional Array</h2>");
//method-1
let age = [12,34,67,89,90,34,56,89,90];
document.write(age+"<br>");
document.write("The value of array at indexing '2': "+age[2]+"<br>");
document.write("<h3>Displaying Array using For loop</h3>");
for(i=0; i<age.length; i++){
    document.write(age[i]+"<br>");
}
age[9] = 100;
document.write(age+"<br>");

//method-2 
let names = new Array();
names[0] = "Usama";
names[1] = "Ali";
names[2] = "Hassan";
names[3] = "Bilal";
document.write(names+"<br>");

//Array Built-in Methods:
//Pop method
document.write("<h3>Pop Method</h3>");
let last_value = age.pop();
document.write("Now array age contain following values: "+age+"<br>");
document.write("Deleted value is: "+last_value+"<br>");

//Push method 
document.write("<h3>Pop Method</h3>");
age.push(21);
document.write("Now array age contain following values: "+age+"<br>");

//Concat method
document.write("<h3>concat Method</h3>");
let new_arr = age.concat(names);
document.write("the new_arr contains these values: "+new_arr+"<br>");
let students = names.concat("hamza","Asra","Maheen");
document.write(students);

//join Method
document.write("<h3>Join Method</h3>");
let ages = age.join("<br>");
document.write(ages+"<br>");

//Multi-dimensional Array
document.write("<h2>Multi-Dimensional Array</h2>");

let records = new Array();
records[0]=["Saba yasmeen", 26, "Developer"];
records[1]=["Neelam Malik", 27, "Instructor"];
records[2]=["Ariba Iqbal", 27, "House Wife"];
document.write("<h2>Employee's Record</h2>");
document.write("<table border=1 cellspacing= 0 cellpadding=10px>");
for(j=0; j<records.length; j++){
    document.write("<tr>");
    for(k=0; k<records[j].length; k++){
        document.write("<td>"+records[j][k]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>");

