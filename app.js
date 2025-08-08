const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const themeToggleButton = document.getElementById("theme-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];

function renderTasks(filter = "all") {
    taskList.innerHTML = '';
    let filteredTasks = tasks;

    if (filter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add(task.priority);
        if (task.completed) li.classList.add("completed");
        li.innerHTML = `
            <span>${task.text}</span>
            <button class="complete-task" onclick="toggleTaskCompletion(${task.id})">✔</button>
            <button class="delete-task" onclick="deleteTask(${task.id})">❌</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();
    const taskPriority = prioritySelect.value;

    if (taskText === "") return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        priority: taskPriority,
        completed: false,
    };

    tasks.push(newTask);
    taskInput.value = '';
    renderTasks();
}

function toggleTaskCompletion(taskId) {
    const task = tasks.find(task => task.id === taskId);
    task.completed = !task.completed;
    renderTasks();
}

function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    renderTasks();
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

function filterTasks(event) {
    const filter = event.target.id;
    renderTasks(filter);
}

// Event Listeners
addTaskButton.addEventListener("click", addTask);
themeToggleButton.addEventListener("click", toggleTheme);
filterButtons.forEach(button => button.addEventListener("click", filterTasks));

// Initial render
renderTasks();
