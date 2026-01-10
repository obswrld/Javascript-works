var todos = ["Buy groceries", "Clean the house", "Pay bills"];
var input = prompt("What would you like to do");
while(input !== "quit"){
    if(input === "list"){
        listTodo();
    }else if(input === "new"){
        addTodo();
    } else if(input === "delete"){
        removeTodo();
    }
    input = prompt("What would you like to do");
}
console.log("Ok, you quit the app");







function listTodo(){
    console.log("**************")
        todos.forEach(function(todo, i){
            console.log( i + ": " + " " + todo);
    });
    console.log("**************")
}
function addTodo(){
    var newTodo = prompt("Enter new todo");
    todos.push(newTodo);
    console.log("Added todo");
}
function removeTodo(){
    var index = prompt("Enter the index you want to delete");
    todos.splice(index, 1);
    console.log("Deleted Todo")
}