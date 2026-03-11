let days= prompt("Enter day name");
document.write("<h2>Switch Case</h2>");
switch(days){
    case "Monday": case "monday": case "MONDAY":
        document.write("Busy Day");
        break;
    case "Tuesday": case "tuesday": case "TUESDAY":
        document.write("Headache");
        break;
    case "Wednesday": case "wednesday": case "WEDNESDAY":
        document.write("Average");
    case "Thursday": case "thursday": case "THURSDAY":
        document.write("same as Yesterday");
        break;
    case "Friday": case "friday": case "FRIDAY":
        document.write("Bless Day");
        break;
    case "Saturday": case "saturday": case "SATURDAY":
        document.write("Weekend");
        break;
    case "Sunday": case "sunday": case "SUNDAY":
        document.write("Holiday");
        break;
    default:
        document.write("enter valid value");
}
