//event listener
const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")

let todoText; // this should be populated hwen user lick on add button

//if w ehave todos in local storage we will read it
let todos = [];
let todosString = localStorage.getItem("todos")
if (todosString){
    todos = JSON.parse(todosString)
}

const populateTodos = ()=> {
    let string = "";
    for 
     todoListUl.innerHTML += innerHTML + String
   
}

addTodoBtn.addEventListener("click", () => {
  console.log("hey i just clicked");
  todoText = inputTag.value 
  console.log (todoText)
  inputTag.value= ""
  let todo = {
    title: todoText,
    isCompleted : false
  }
  todos.push (todo)
  localStorage.setItem("todos", JSON.stringify(todos))
})