
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskSubject = document.getElementById("taskSubject");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    const completed = tasks.filter(task => task.completed).length;
    const total = tasks.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        `You have completed ${completed} of ${total} tasks.`;

    const filter = taskFilter.value;

    const filteredTasks = tasks.filter(task => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        taskList.textContent = tasks.length === 0
            ? "No tasks yet. Add your first task!"
            : "No tasks found.";
        return;
    }

    filteredTasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;

        const subject = document.createElement("p");
        subject.className = "task-meta";
        subject.textContent = task.subject;

        info.append(title, subject);

        const date = document.createElement("span");
        date.className = "task-date";
        date.textContent = task.date;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        item.append(checkbox, info, date, deleteButton);
        taskList.appendChild(item);
    });
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const subject = taskSubject.value.trim();
    const date = taskDate.value;

    if (!title || !subject || !date) return;

    const newTask = {
        id: Date.now(),
        title: title,
        subject: subject,
        date: date,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    taskForm.reset();
    renderTasks();
});

taskFilter.addEventListener("change", renderTasks);

renderTasks();
