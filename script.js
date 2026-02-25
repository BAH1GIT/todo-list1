let taskList = document.getElementById("taskList")

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        return;
    }


    let li = document.createElement("li")
    li.innerHTML = taskText;

    let editButton = document.createElement("button")
    editButton.innerHTML = '<ion-icon name="pencil-outline" class ="modify"></ion-icon>'
    li.appendChild(editButton)
    editButton.onclick = function () {
        editTask(li)
    }


    let deleteButton = document.createElement("button")
    deleteButton.innerHTML = '<ion-icon name="trash-outline" class = "delete"></ion-icon>'
    li.appendChild(deleteButton)
    deleteButton.onclick = function () {
        deleteTask(li)
    }

    // let nom =document.createElement('h4')
    // nom.innerText = "mon nom"
    // li.appendChild(nom )

    taskList.appendChild(li)
    taskInput.value = '';
}
function editTask(task) {
    let taskTextElement = task.firstChild;
    let taskText = taskTextElement.textContent;
    let newTaskText = prompt('Modifier la tache:', taskText);
    if (newTaskText === null || newTaskText === "" || newTaskText === " ") {
        return;
    }
    taskTextElement.textContent = newTaskText;
}
function deleteTask(task) {
    taskList.removeChild(task)
}