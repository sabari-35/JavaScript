//Higher Order Functions and CallBack Functions

function functionOne(){
    console.log("I am function one");
}

function functionTwo(){
    console.log("I am function two");
}

functionOne(functionTwo()); // functionOne is a higher order function because it is calling another function as an argument and functionTwo is a callback function because it is being passed as an argument to another function

function add(callback,a,b){
     callback(50,30);
    console.log("res: " + (a + b));
}
function Sub(num1,num2){
    console.log("res: " + (num1 - num2));
}
add(Sub,10,20); // sub is a callback function and add is a higher order function