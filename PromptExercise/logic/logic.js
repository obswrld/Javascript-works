function printReverse(arr) {
    for (let i = arr.length - 1; i >= 0; i--) {
        console.log(arr[i]);
    }
}
printReverse([1, 2, 3, 4, 5]);


function isUniform(arr) {
    let firstarr = arr[0];
    for (let i = 1; i <arr.length; i++){
        if(arr[i] !== firstarr){
            return false;
        }
    }
    return true;
}
console.log(isUniform([1,1,1,1]));
console.log(isUniform([1,2,1,1]));
console.log(isUniform(["a","a","a"]));
console.log(isUniform(["a","b","a"]));


function sumArray(arr) {
    let total = 0;
    arr.forEach(function(element){
        total += element;
    });
    return total;
}
console.log(sumArray([1,2,3]));
console.log(sumArray([10,3,10,4]));

function max(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(max([1,2,3]));
console.log(max([10,3,10,4]));


function greet(name) {
    console.log("Hello " + name);
}
greet("Alice");