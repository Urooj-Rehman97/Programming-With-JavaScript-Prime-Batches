function calculation(){
    var git=parseInt(document.getElementById("mark1").value);
    var xml=parseInt(document.getElementById("mark2").value);
    var pjs=parseInt(document.getElementById("mark3").value);
    var sql=parseInt(document.getElementById("mark4").value);
    var php=parseInt(document.getElementById("mark5").value);
    var obt=git+xml+pjs+sql+php;
    if(git==0 || xml==0 || pjs==0 || sql==0 || php==0){
        alert("Must Enter all Marks");
    }
    else if(git>100 || xml>100 || pjs>100 || sql>100 || php>100){
        alert("Enter valid number");
    }else{
        document.getElementById("obtain").innerText=obt;
        var per=obt/500*100;
        document.getElementById("per").innerText=per;
        if(per>=80 && per<=100){
            document.getElementById("grade").innerHTML="<span style='color:green;'>A-one grade</span>";
        }else if(per>=70 && per<80){
            document.getElementById("grade").innerText="A grade";
        }else if(per>=60 && per<70){
            document.getElementById("grade").innerText="B grade";
        }else if(per>=50 && per<60){
            document.getElementById("grade").innerText="C grade";
        }else if(per>=40 && per<50){
            document.getElementById("grade").innerText="D grade";
        }
        else{
            document.getElementById("grade").innerHTML="<span style='color:red;'>F</span>";
        }
        if(git<40 || xml<40 || pjs<40 || sql<40 || php<40){
            document.getElementById("remarks").innerHTML="<span style='color:red;'>Fail</span>";
        }else{
            document.getElementById("remarks").innerHTML="<span style='color:green;'>Pass</span>";

        }
    }
}