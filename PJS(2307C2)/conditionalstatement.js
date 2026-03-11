//if-else
document.write("<h2>If-else Statement</h2>");

let age=prompt("Enter your Age: ");
if(age>=18){
    document.write("you are Eligible");
}
else{
    document.write("You are not Eligible");
}
//if-else if
document.write("<h2>if-else if</h2>");
if(age>=10&&age<=17){
    document.write("Sorry! You are too jawan");
}else if(age>=18&&age<=30){
    document.write("Yes You are qabil hoing");
}else if(age>=31 && age<=50){
    document.write("Sorry! you are so buddha");
}
//switch case
document.write("<h2>Switch Case</h2>");
var season=prompt("Enter your Favourite Season: ");
switch(season){
    case "Winter": case "winter":
        document.write("Short Season");
        break;
    case "Summer": case "summer":
        document.write("May to August");
        break;
    case "Autumn": case "autumn":
        document.write("Feeling sad");
        break;
    case "Spring": case "spring":
        document.write("Most favourite season");
        break;
    default:
        document.write("Invalid Season name");
}

