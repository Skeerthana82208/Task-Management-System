let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const name = document.getElementById("taskInput").value.trim();
    const date = document.getElementById("taskDate").value;
    const priority = document.getElementById("taskPriority").value;

    if (!name) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        date: date,
        priority: priority,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filterTasks").value;

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.name.toLowerCase().includes(search);

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        const details = document.createElement("div");

        const taskText = document.createElement("span");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        taskText.style.cursor = "pointer";
        taskText.onclick = () => toggleTask(task.id);

        const info = document.createElement("p");
        info.style.fontSize = "12px";
        info.style.marginTop = "5px";
        info.textContent =
            "Due: " + (task.date || "Not set") +
            " | Priority: " + task.priority;

        const priority = document.createElement("span");
        priority.textContent = task.priority;
        priority.className = "priority " + task.priority.toLowerCase();

        details.append(taskText, info, priority);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.onclick = () => deleteTask(task.id);

        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "5px";

        actions.append(editBtn, deleteBtn);
        li.append(details, actions);

        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const newName = prompt("Edit task:", task.name);

    if (newName !== null && newName.trim()) {
        task.name = newName.trim();
        saveTasks();
        displayTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    displayTasks();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("totalTasks").textContent = "Total: " + total;
    document.getElementById("completedTasks").textContent = "Completed: " + completed;
    document.getElementById("pendingTasks").textContent = "Pending: " + (total - completed);
}

document.getElementById("searchInput").addEventListener("input", displayTasks);
document.getElementById("filterTasks").addEventListener("change", displayTasks);

displayTasks();
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    document.getElementById("themeBtn").textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    localStorage.setItem("theme", isDark ? "dark" : "light");
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("themeBtn").textContent = "☀️ Light Mode";
}