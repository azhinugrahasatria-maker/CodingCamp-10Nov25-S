/// temporary storage for todo items
let todos = [];

function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

 /// validation
    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both fields.');
} else {
    ///add todo item to the list
    todos.push({ text: todoInput.value, date: todoDate.value });
    todoInput.value = '';
    todoDate.value = '';

    renderTodos();
}
}

/// funtion to render todo items to the DOM
function renderTodos() {
    /// get the todo list container
    const todoList = document.getElementById('todo-list');
    
   // clear existing list
    todoList.innerHTML = '';
    
    // render each todo item
    todos.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2x1">${todo.text} <span class="text-sm text-gray-500">${todo.date}</span></p>
            <hr />
        </li>`;
    });
}

// function to clear all todo items
function clearTodos() {
    todos = [];
    renderTodos(); 
}

// placeholder for future functionality
function filterTodos() {}