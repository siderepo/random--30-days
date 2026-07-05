// alert("Connected");

// Get add  buttton
let addBtn =document.getElementById("add-btn");
// Get Task
let getBtn = document.getElementById("input");

// Display Task
let displayBtn = document.querySelector(".task");

// Local Storage
let tasks = [];
// function to add task
function displayTask(){
//Empty alert
if(getBtn.value === ""){
    alert("Enter your task");
    return;

}
    // store input value
    let taskText = getBtn.value;

    // save to local storage
    tasks.push(taskText);
    localStorage.setItem("tasks",JSON.stringify(tasks));

    createTask(taskText);

    getBtn.value = "";
    
}
function createTask(taskText) {
        //Create div
        let div = document.createElement('div');
        // Add Class
        div.classList.add("task-item");
        //Add text
        div.textContent = taskText;
        //Show on screen
        displayBtn.append(div);

         // Clear input after adding
    getBtn.value = "";

        
        
        
        // Delete Task
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete Task";
        deleteBtn.classList.add('delete-task');
        
        // delete All
        let deleteAll = document.createElement("button");
        deleteAll.textContent = "Delete all";
        deleteAll.classList.add("delete-all");
        // menu.append(deleteAll);
        
        // delete event
        deleteBtn.addEventListener("click", function(event){
            event.stopPropagation();
            div.remove();

            tasks = tasks.filter(function(task){
                return task !== taskText;
            });
            localStorage.setItem("tasks", JSON.stringify(tasks));
        })
        
        // Complete Task
        div.addEventListener("click", function(){
            div.classList.toggle("completed");
        })
        
        // Show hide popup
        div.addEventListener('contextmenu',function(event){
            menu.classList.toggle("hidden");
            // deleteAll.classList.toggle("hidden");
            event.preventDefault();

        })
        
        // pop-up menu
        function deletePopup(){
            
            let menu = document.createElement("div");
            menu.classList.add("menu","hidden");
            menu.append(deleteBtn);
            div.append(menu);
            menu.append(deleteAll);
            return menu;
            // return deleteAll;
            
         
         

        }
      let menu =  deletePopup();
  
    
    


    }
        
    




// keydown events
getBtn.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        displayTask();

    }
})

// Event listeners
addBtn.addEventListener("click", displayTask);


// local storage event listener

window.addEventListener("DOMContentLoaded", function(){
    let savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if(savedTasks){
        savedTasks.forEach(function(task){
            createTask(task);
        })
    }
})


// del