var question = prompt("Are we there yet?");
while (question.indexOf("yes") === -1 && question.indexOf("yeah") === -1){
    var question = prompt("Are we there yet?");
}
alert("Yay, we made it!");

function sayHi(){
    console.log("Hello World!");
    console.log("Good bye");
}