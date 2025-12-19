const inputbox=document.getElementById("input-box");
const addbtn=document.getElementById("add-task-btn");
const listcontainer=document.getElementById("list-container");
function addtask(){
    if(inputbox.value===''){
        alert("You must write something!");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputbox.value;
        listcontainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
        inputbox.value="";
    }
    inputbox.value="";
}
listcontainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
    }
},false);
inputbox.addEventListener("keydown", function(e){
    if (e.key === "Enter") {
        addtask();
    }
});
function savedata(){
    localStorage.setItem("data",listcontainer.innerHTML);
}
function showtask(){
    listcontainer.innerHTML=localStorage.getItem("data");
}
showtask();
setInterval(function(){
    savedata();
}   ,1000);