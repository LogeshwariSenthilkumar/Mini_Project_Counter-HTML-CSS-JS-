const mylabel=document.getElementById("mylabel");
const decrement=document.getElementById("decrement");
const increment=document.getElementById("increment");
const reset=document.getElementById("reset");
let count=0;

increment.onclick=function(){
    count++;
    mylabel.textContent=count;
}
decrement.onclick=function(){
    count--;
    mylabel.textContent=count;
}
reset.onclick=function(){
    count=0;
    mylabel.textContent=count;
}
