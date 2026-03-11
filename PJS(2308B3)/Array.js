//Array
//Single Dimensional Array
document.write("<h1>Array</h1>");
document.write("<h2>Single Dimensional Array</h2>");
let ary=[" Git", " XML & JSON", " PJS", " MySQL", " Php", " Asp.net"];
document.write(ary+"<br>");
document.write(ary[2]);
document.write("<h3>Displaying Array using loop</h3>");
for(i=0; i<ary.length; i++){
    document.write(ary[i]+"<br>");
}
document.write("The Length of array is: "+ary.length);
ary[6]="Laravel";
document.write(ary+"<br>");
ary[1]=" Bootstrap & JQuery";
document.write(ary+"<br>");

let records= new Array();
records[0]="Urooj Rehman";
document.write(records+"<br>");


//Array Built-in Methods
//Concat Method
document.write("<h2>Array Built-in Methods</h2>");
document.write("<h3>Concat() Method</h3>");
let emp_id=[123, 56,89, 34,789];
let a= emp_id.concat(ary);
document.write(a+"<br>");

//Pop Method
document.write("<h3>Pop() Method</h3>");
let b=ary.pop();
document.write(ary+"<br>");
document.write(b+"<br>");

//Push Method
ary.push("C#");
document.write(ary+"<br>");

//Join Method
document.write("<h3>Join() Method</h3>");
let c=ary.join("<br>");
document.write(c+"<br>");

//Multidimensional Array

document.write("<h2>Multi-Diomensional Array</h2>");
let info= new Array();
info[0]=["Maheen", 17, "DISM", "PJS"];
info[1]=["Asra", 18, "DISM", "PJS"];
info[2]=["Nabiha", 17, "DISM", "PJS"];
info[3]=["Aena", 19, "DISM", "PJS"];

document.write(info+"<br>");
document.write("<br><br><br>");

document.write("<table border=1; cellspacing=0; cellpadding=20px>");
for(k=0; k<info.length; k++){
    document.write("<tr>")

    for(l=0; l<4; l++){
        document.write("<td>"+info[k][l]+"</td>");
    }
    document.write("</tr>");
}
document.write("</table>")









