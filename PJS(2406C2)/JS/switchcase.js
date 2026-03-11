document.write("<h1>Switch Case</h1>");
let lang = prompt("Enter your best Programming Language: ");
switch (lang) {
    case "HTML": case "html": case "Html":
        document.write("<h3>HTML</h3>");
        document.write("<p>HTML ia a markup language that used to display content on the browser</p>");
        break;
    case "CSS":
        document.write("<h3>CSS</h3>");
        document.write("<p>CSS stands for Cascading Style Sheet. It is used to beautify your content</p>");
        break;
    case "JavaScript":
        document.write("<h3>JavaScript</h3>");
        document.write("<p>JavaScript is a client-side scripting Language thats makes your pages attractive.</p>");
        break;
    case "PHP":
        document.write("<h3>PHP</h3>");
        document.write("<p>PHP stands for HyperText Preprocessor. PHP is a server-side scripting language that is used to create dynamic web applications.</p>");
        break;
    default:
        document.write("Enter valid language!!");
}