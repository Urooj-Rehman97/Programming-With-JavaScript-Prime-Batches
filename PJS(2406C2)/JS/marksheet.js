function calculation(){
    let git = parseInt(document.getElementById("git").value);
    let xml = parseInt(document.getElementById("xml").value);
    let pjs = parseInt(document.getElementById("pjs").value);
    let sql = parseInt(document.getElementById("mysql").value);
    let php = parseInt(document.getElementById("php").value);

    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Invalid Marks! each marks must be in between 0 and 100");
    }else{
        document.getElementById("total").innerText = 500;
        let obt = git + xml + pjs + sql + php;
        document.getElementById("obt").innerText = obt;

        let per = (obt/500)*100;
        document.getElementById("per").innerText = per + "%";

        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A-One Grade</span>";
        }else if(per>=70 && per<=79){
            document.getElementById("grade").innerHTML = "<span style='color:green'>A Grade</span>";
        }else if(per>=60 && per<=69){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>B Grade</span>";
        }else if(per>=50 && per<=59){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>C Grade</span>";
        }else if(per>=40 && per<=49){
            document.getElementById("grade").innerHTML = "<span style='color:brown'>D Grade</span>";
        }else{
            document.getElementById("grade").innerHTML = "<span style='color:red'>F Grade</span>";

        }

        if(git<45 || xml<45 || pjs<45 || sql<45 || php<45){
            document.getElementById("remarks").innerHTML = "<span style='color:red; font-weight:bold'>FAIL</span>";
        }else{
            document.getElementById("remarks").innerHTML = "<span style='color:green; font-weight:bold'>PASS</span>";

        }

    }
}