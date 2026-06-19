const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const taskList = document.getElementById("taskList");

loadTasks();

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        text: taskText,
        date: dueDate.value,
        priority: priority.value,
        completed: false
    };

    createTaskElement(task);

    saveTask(task);

    taskInput.value = "";
    dueDate.value = "";

    updateCount();
}

function createTaskElement(task) {

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    taskInfo.innerHTML =
        `<strong>${task.text}</strong><br>
         Priority: ${task.priority}<br>
         Due Date: ${task.date || "Not Set"}`;

    if (task.completed) {
        taskInfo.classList.add("completed");
    }

    const btnContainer = document.createElement("div");
    btnContainer.className = "task-buttons";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.className = "complete-btn";

    completeBtn.onclick = function () {
        taskInfo.classList.toggle("completed");
        updateStorage();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
        li.remove();
        updateStorage();
        updateCount();
    };

    btnContainer.appendChild(completeBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(btnContainer);

    taskList.appendChild(li);
}

function saveTask(task) {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task);
    });

    updateCount();
}

function clearTasks() {

    if (confirm("Delete all tasks?")) {

        taskList.innerHTML = "";

        localStorage.removeItem("tasks");

        updateCount();
    }
}

function updateStorage() {

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {

        const text =
            li.querySelector(".task-info strong").textContent;

        const lines =
            li.querySelector(".task-info").innerHTML.split("<br>");

        const priority =
            lines[1].replace("Priority: ", "");

        const date =
            lines[2].replace("Due Date: ", "");

        const completed =
            li.querySelector(".task-info")
                .classList.contains("completed");

        tasks.push({
            text,
            priority,
            date,
            completed
        });
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateCount() {

    document.getElementById("taskCount")
        .textContent =
        "Total Tasks: " +
        document.querySelectorAll("#taskList li").length;
}

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});