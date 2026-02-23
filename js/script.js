let tasks = [];
let currentFilter = "all";

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");

    const taskText = taskInput.value.trim();
    const dueDate = dateInput.value;

    if (taskText === "" || dueDate === "") {
        alert("Please fill all fields!");
        return;
    }

    
    const task = {
        id: Date.now(),
        text: taskText,
        date: dueDate,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";
    dateInput.value = "";

    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${task.text}</td>
            <td>${task.date}</td>
            <td class="${task.completed ? 'status-completed' : 'status-pending'}">
                ${task.completed ? "Completed" : "Pending"}
            </td>
            <td>
                <button onclick="toggleStatus(${task.id})">✓</button>
                <button onclick="deleteTask(${task.id})">🗑</button>
            </td>
        `;

        taskList.appendChild(row);
    });
}

function toggleStatus(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

const popup = document.getElementById("longPressPopup");
let hoverTimer;

function enableHoverPopup(button, text) {
    if (!button) return;

    button.addEventListener("mouseenter", () => {
        hoverTimer = setTimeout(() => {
            popup.textContent = text;

            const rect = button.getBoundingClientRect();
            popup.style.top = rect.top - 45 + "px";
            popup.style.left = rect.left + "px";

            popup.classList.add("show");
        }, 400);
    });

    button.addEventListener("mouseleave", () => {
        clearTimeout(hoverTimer);
        popup.classList.remove("show");
    });
}

window.onload = function() {
    enableHoverPopup(document.getElementById("addBtn"), "Add a new task");
    enableHoverPopup(document.getElementById("allBtn"), "Show all tasks");
    enableHoverPopup(document.getElementById("completedBtn"), "Show completed tasks");
    enableHoverPopup(document.getElementById("pendingBtn"), "Show pending tasks");
    enableHoverPopup(document.getElementById("taskList"), "Click ✓ to toggle status, 🗑 to delete");
};