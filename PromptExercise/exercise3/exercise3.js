var secretNumber = 5;
var guess = prompt("Guess a number: ");
if (secretNumber < guess){
    alert("Opps, to low!");
} else if (secretNumber > guess){
    alert("Opps, too high!");
} else {
    alert("Correct!!!");
}