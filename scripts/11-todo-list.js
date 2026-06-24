const todoList=[{name:'make dinner', dueDate:'10-12-2027'},{name:'wash dishes', dueDate:'10-09-2030'}];

rendertodoList();
function rendertodoList () {
    let todoListHTML = '';

    for(let i = 0; i < todoList.length; i++){
        const todoObject = todoList[i];
        const name = todoObject.name;
        const dueDate = todoObject.dueDate;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div> 
        <button onclick='todoList.splice(${i}, 1);
        rendertodoList();' class="delete-todo-button">Delete</button>`;
        todoListHTML +=html;
    }
  

    document.querySelector('.js-todo-list')
        .innerHTML = todoListHTML;
    };
function addTodo () {
    const inputElement = document.querySelector('.js-name-input')
    const dateInputElement = document.querySelector('.js-due-date-input')
    const name = inputElement.value;
    const dueDate = dateInputElement.value;
    todoList.push({name:name, dueDate:dueDate});
   
    inputElement.value = '';
    rendertodoList();
};