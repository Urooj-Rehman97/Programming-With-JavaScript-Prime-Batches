function calculation(){
    let git=parseInt(document.getElementById("mark1").value);
    let xml=parseInt(document.getElementById("mark2").value);
    let pjs=parseInt(document.getElementById("mark3").value);
    let sql=parseInt(document.getElementById("mark4").value);
    let php=parseInt(document.getElementById("mark5").value);
    let obt=git+xml+pjs+sql+php;
    if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Enter Valid Marks");
    }
    else{
        document.getElementById("obtain").innerText=obt;
        let per=obt/500*100;
        document.getElementById("per").innerText=per;
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML="<span style='color:green;'>A-one Grade</span>"
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerHTML="<span style='color:green;'>A Grade</span>"
        } else if(per>=60 && per<70){
            document.getElementById("grade").innerText="B-Grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText="C Grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerText="D Grade";
        }else{
            document.getElementById("grade").innerHTML="<span style='color:red;'>F</span>";

        }
        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML="<span style='color:red;'>Fail</span>";
        }else{
            document.getElementById("remarks").innerHTML="<span style='color:green;'>Pass</span>";
        }
    }
}  
