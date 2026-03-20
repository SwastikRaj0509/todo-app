let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (filter === "completed" && !task.done) return;
        if (filter === "pending" && task.done) return;

        let li = document.createElement("li");

        li.innerText = task.text;
        if (task.done) li.classList.add("completed");

        li.onclick = () => {
            task.done = !task.done;
            saveTasks();
            renderTasks();
        };

        let del = document.createElement("button");
        del.innerText = "X";
        del.onclick = (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(del);
        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value === "") return;

    tasks.push({ text: input.value, done: false });
    input.value = "";

    saveTasks();
    renderTasks();
}

function filterTasks(type) {
    renderTasks(type);
}

function clearAll() {
    tasks = [];
    saveTasks();
    renderTasks();
}

renderTasks();