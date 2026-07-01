// getting elements
let taskInput = document.getElementById("input");
let addBtn = document.getElementById("add-btn");
let display = document.querySelector(".task");


// function to create tasks
function displayTasks(){

    // check empty input
    if(taskInput.value === ""){
        alert("Enter task");
        return;
    }

    // create task item
    let div = document.createElement("div");
    div.classList.add("task-item");

    // task text
    let span = document.createElement("span");
    span.textContent = taskInput.value;

    // complete task
    div.addEventListener("click", function(){
        div.classList.toggle("completed");
    });

    // menu button
    // popup menu
    let menu = document.createElement("div");
    menu.classList.add("menu", "hidden");

    // delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑 Delete task";
    deleteBtn.classList.add("delete-option");

    // delete task
    deleteBtn.addEventListener("click", function(){
        div.remove();
    });

    // show / hide popup
   div.addEventListener("contextmenu", function(event){
    event.preventDefault();


    // close other menus
    document.querySelectorAll(".menu").forEach(function(item){
        item.classList.add("hidden");
    })

    // show current menu
    menu.classList.toggle("hidden");
   });

    // append elements
    menu.appendChild(deleteBtn);

    div.appendChild(span);
    // div.appendChild(menuBtn);
    div.appendChild(menu);

    display.appendChild(div);

    // clear input
    taskInput.value = "";
}


// add task button
addBtn.addEventListener("click", displayTasks);


// enter key support
taskInput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        displayTasks();
    }

});


// close popup when clicking outside
document.addEventListener("click", function(){

    document.querySelectorAll(".menu").forEach(function(menu){
        menu.classList.add("hidden");
    });

});