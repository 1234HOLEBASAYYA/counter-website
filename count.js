let count=0;
 const increase=document.getElementById("bu3");
  const decrease=document.getElementById("bu1");
 const  reset=document.getElementById("bu2");
 const  label1=document.getElementById("label");
 increase.onclick=function()
{
    count++;
    label1.textContent=count;
}
decrease.onclick=function()
{
    count--;
    label1.textContent=count;
}
reset.onclick=function()
{
    count=0;
    label1.textContent=count;
}
