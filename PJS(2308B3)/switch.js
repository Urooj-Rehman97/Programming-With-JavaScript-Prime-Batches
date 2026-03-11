//Switch Case
document.write("<h3>Switch case to print message according to week day</h3>")
let day=prompt("Enter day name: ");
switch(day){
    case "Monday": case "monday": case "MONDAY":
        document.write(`New beginning<br>`);
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Nothing Special<br>");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Bad day<br>");
        break;
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("Another Busy day");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Sunday is coming");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Weekend");
        break;
    default:
        document.write("Invalid Input");
}