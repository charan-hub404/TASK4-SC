const list=document.getElementById("list");
let tasks=JSON.parse(localStorage.getItem("tasks")||"[]");
function save(){localStorage.setItem("tasks",JSON.stringify(tasks));render();}
function addTask(){
let t=task.value.trim(); if(!t)return alert("Enter task");
tasks.push({text:t,date:date.value,time:time.value,done:false});
task.value="";date.value="";time.value="";save();}
function render(){
list.innerHTML="";
tasks.forEach((x,i)=>{
let li=document.createElement("li");li.className="task";
li.innerHTML=`<div><h3 class="${x.done?'done':''}">${x.text}</h3><small>📅 ${x.date||'No Date'} ⏰ ${x.time||'No Time'}</small></div>
<div class="actions">
<button onclick="toggle(${i})">${x.done?'Undo':'Done'}</button>
<button onclick="editTask(${i})">Edit</button>
<button onclick="del(${i})">Delete</button></div>`;
list.appendChild(li);});}
function toggle(i){tasks[i].done=!tasks[i].done;save();}
function del(i){tasks.splice(i,1);save();}
function editTask(i){
let n=prompt("Edit task",tasks[i].text);
if(n){tasks[i].text=n;save();}
}
render();