function calc(val) 
{
    document.getElementById("display").value += val;
}
function result()
{
    document.getElementById("display").value = eval(document.getElementById("display").value);
}
function ClearDisplay() 
{
    document.getElementById("display").value = "";
}