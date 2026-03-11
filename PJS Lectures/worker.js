function bg()
{
if(document.getElementsByTagName("body")[0].style.backgroundColor=="darkred")
{
    document.getElementsByTagName("body")[0].style.backgroundColor="green";
}
else
{
    document.getElementsByTagName("body")[0].style.backgroundColor="darkred";
}
}

function xx()
{
    worker.postMessage('MORNING');
}

worker.onmessage = function(message)
{
    document.getElementById("print").innerHTML=message.data;
}