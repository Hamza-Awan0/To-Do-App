let todos = [];

const todoList = document.getElementById('todoList');
const todoInput = document.getElementById('todoInput');
const addButton = document.getElementById('addButton');

addButton.addEventListener("click", () => {
    let taskText = todoInput.value.trim();
    if (taskText === '') {
        alert("Invalid Value, enter again");
        return;
    } 
    const newTodo = {
        text: taskText,
        completed: false
    };
    todos.push(newTodo);
    console.log('User Added: ', taskText);
    todoInput.value = '';
    renderTodos();
})

todoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addButton.click();
    }
});

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.textContent = todo.text + ' ';
    
    // Delete button for each task
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    // Add event listener to delete button
    deleteBtn.addEventListener('click', () => {
        deleteTodo(index);
    })

    //Now append the delete button to the list item
    li.appendChild(deleteBtn);

    //now updating the li in the list
    todoList.appendChild(li);
    })
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}