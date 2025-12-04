let todos = [];

function loadtodos() {
  let saved = localStorage.getItem('todos');

  if (saved) {
    todos = JSON.parse(saved);
  }
   displaytodos();
}

function savetodos() {
  localStorage.setItem('todos', JSON.stringify(todos));

}
//add 
function addtodo() {

  let input = document.getElementById('todoInput');

  let text = input.value.trim();

  if (text === '') {
    alert("enter the task");
    return;

  }

  todos.push(text);

  savetodos();

  input.value = '';


  displaytodos();




}

function displaytodos() {

  let list = document.getElementById('list');

  list.innerHTML = '';


  for (let i = 0; i < todos.length; i++) {

    let li = document.createElement('li');

    li.innerHTML = `<span>${todos[i]}</span>
                <div class="del-edit-btn">
                <button onclick="editTodos(${i})" class="edit-btn list-btn">Edit</button>
                <button onclick="deleteTodos(${i})" class="delete-btn list-btn">Delete</button>
            </div>`;
    list.appendChild(li);
  }
}
 

if (todoInput) { // A check to ensure the element exists
    todoInput.addEventListener("keydown", (key) => {
        if (key.key === "Enter") {
            addtodo();
            key.preventDefault(); // Prevents the default form submission/re-focus
        }
    });
}

function editTodos(index){
  let currentext = todos[index]; 

  let newtext =prompt('Edit task:',currentext); 

  if(newtext !== null&& newtext.trim() !=='') {

    todos[index] = newtext.trim();

    savetodos(); 

    displaytodos(); 

  }
}


function deleteTodos(index){

  if(confirm('Delete this task?')) {

    todos.splice(index,1); 

    savetodos(); 
  

    displaytodos(); 
  }

}

loadtodos(); 




