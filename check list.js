
const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("input-task");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskContainer.innerHTML = "";

    tasks.forEach((task, index) => {
        let taskDiv = document.createElement("div");
        taskDiv.classList.add("task");

        let li = document.createElement("li");
        li.innerText = task.text;

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        taskDiv.appendChild(li);

        let checkBtn = document.createElement("button");
        checkBtn.innerHTML = '<i class="fas fa-check"></i>';
        checkBtn.classList.add("checkTask");

        taskDiv.appendChild(checkBtn);

        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = '<i class="fas fa-trash-can"></i>';
        deleteBtn.classList.add("DeleteTask");

        taskDiv.appendChild(deleteBtn);

        // Complete task
        checkBtn.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });

        // Delete task
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        taskContainer.appendChild(taskDiv);
    });
}

// Add new task
addTask.addEventListener("click", () => {
    let taskText = inputTask.value.trim();

    if (taskText === "") {
        alert("Please enter task");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    inputTask.value = "";
});

// Add task by pressing Enter
inputTask.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask.click();
    }
});

// Display saved tasks when page loads
displayTasks();
