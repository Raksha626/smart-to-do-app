let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


displayTasks();


function addTask(){

    let input=document.getElementById("taskInput");

    if(input.value=="")
    {
        alert("Enter task");
        return;
    }


    tasks.push({

        text:input.value,
        completed:false

    });


    save();
    input.value="";

}



function displayTasks(list=tasks){

let ul=document.getElementById("taskList");

ul.innerHTML="";


list.forEach((task,index)=>{


let li=document.createElement("li");


li.innerHTML=`

<span onclick="completeTask(${index})"
class="${task.completed?'completed':''}">
${task.text}
</span>

<button onclick="deleteTask(${index})">
X
</button>

`;


ul.appendChild(li);


});


}



function completeTask(index){

tasks[index].completed=!tasks[index].completed;

save();

}



function deleteTask(index){

tasks.splice(index,1);

save();

}



function save(){

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}



function showAll(){

displayTasks(tasks);

}



function showPending(){

displayTasks(
tasks.filter(t=>!t.completed)
);

}



function showCompleted(){

displayTasks(
tasks.filter(t=>t.completed)
);

}



function darkMode(){

document.body.classList.toggle("dark");

}