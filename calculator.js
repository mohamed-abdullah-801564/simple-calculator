function display(val)
{
    document.getElementById("display").value = document.getElementById("display").value + val;
}
function clearbtn(){
    document.getElementById("display").value="";
}
function inputfunc(){
var userinput=document.getElementById("display").value;
var result=eval(userinput);
document.getElementById("display").value=result;
}