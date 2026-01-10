function square(num) {
    return console.log(num * num)
}
function sayHello(name){

    return console.log("Hello there " + name + " ! ")
}
function capitalize(str){
    return str.charAt(0).toUppercase() + str.slice(1);
}
function captalizeTwo(str){
    if(typeof str === "number"){
        return "Must be a String"
    }
    return str.charAt(0).toUppercase() + str.slice(1);
}
sayHello("Mary");
function factorial(num){
    var result = 1;
    for(var i = 2; i <= num; i++){
        result *= i;
    }
    return result;
}
function factorialTwo(num){
    if(num == 0){
        return 1;
    }
    var result = num;
    for(var i = num -1; i >= 1; i--){
        result *= i;
    }
    return result;
}
function kebabToSnake(str){
    var newStr = str.replace(/-/g, "_")
    return newStr;
}

//Higher Order Function
function sing(){
    console.log("Twinkle Twinkle");
    console.log("Little star");
}
setInterval(sing, 1000);

setInterval(function(){
    console.log("The beach House")
}, 2000)



var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var colors = ['red', 'orange', 'yellow', 'green'];


numbers.forEach(function(color){
    if(color% 3===0){
        console.log(color)
    }
});