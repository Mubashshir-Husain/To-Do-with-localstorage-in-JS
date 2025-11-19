const item = document.querySelector("#item");
const toDoBox = document.querySelector("#to-do-box");

let todoList = [];        // All-items store here
let editingItemIndex = null; 

// Load data on pageload
window.onload = () => {
    const stored = JSON.parse(localStorage.getItem("todos"));
    if (stored) {
        todoList = stored;
        renderTodos();
    }
};

// Save in LocalStorage
function saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(todoList));
}

// Add ToDo
function addToDo(text) {
    todoList.push({ text, done: false });
    saveToLocalStorage();
    renderTodos();
}

// edit ToDo
function editTodo(index, newText) {
    todoList[index].text = newText;
    saveToLocalStorage();
    renderTodos();
}

// Delete To-Do
function deleteTodo(index) {
    todoList.splice(index, 1);
    saveToLocalStorage();
    renderTodos();
}

// mark as Complete
function toggleDone(index) {
    todoList[index].done = !todoList[index].done;
    saveToLocalStorage();
    renderTodos();
}

// Render All To-Do Items
function renderTodos() {
    toDoBox.innerHTML = ""; // Clear list before adding items

    todoList.forEach((todo, index) => {
        const li = document.createElement("li");
        li.classList.toggle("done", todo.done);

        li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <i class="edit-btn fa-solid fa-pen-to-square" data-index="${index}"></i>
            <i class="delete-btn fa-solid fa-trash" data-index="${index}"></i>
        `;

        // Mark as complete
        li.addEventListener("click", () => toggleDone(index));

        // Edit button
        li.querySelector(".edit-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            editingItemIndex = index;
            item.value = todo.text;
            item.focus();
        });

        // Delete button
        li.querySelector(".delete-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteTodo(index);
        });

        toDoBox.appendChild(li);
    });
}

// Input Handl (Add & Edit)
item.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        const text = item.value.trim();
        if (text === "") return;

        // EDIT mode
        if (editingItemIndex !== null) {
            editTodo(editingItemIndex, text);
            editingItemIndex = null;
        } 
        // ADD mode
        else {
            addToDo(text);
        }

        item.value = "";
    }
});
