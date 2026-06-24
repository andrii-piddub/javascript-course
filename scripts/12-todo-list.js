const todoList=[{name:'make dinner', dueDate:'10-12-2027'},{name:'wash dishes', dueDate:'10-09-2030'}];

rendertodoList();
function rendertodoList () {
    let todoListHTML = '';

    todoList.forEach(function(todoObject, index){
        const name = todoObject.name;
        const dueDate = todoObject.dueDate;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div> 
        <button  class="delete-todo-button 
        js-delete-todo-button">Delete</button>`;
        todoListHTML +=html;

    });
    document.querySelector('.js-todo-list')
        .innerHTML = todoListHTML;

    document.querySelectorAll('.js-delete-todo-button')
    .forEach((deleteButton, index) => {
        deleteButton.addEventListener('click',()=>{
            console.log(index);
            todoList.splice(index,1);
            rendertodoList();
        })
    })
};


document.querySelector('.js-add-todo-button')
.addEventListener('click', () =>{
    addTodo();
})
function addTodo () {
    const inputElement = document.querySelector('.js-name-input')
    const dateInputElement = document.querySelector('.js-due-date-input')
    const name = inputElement.value;
    const dueDate = dateInputElement.value;
    todoList.push({name:name, dueDate:dueDate});
   
    inputElement.value = '';
    rendertodoList();
};