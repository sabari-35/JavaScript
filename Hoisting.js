    //Variable declaration Hosting 

//using var
console.log(a); // prints undefined due to hoisting to the top
var a = 10;
console.log(a); // prints 10


//using let,const
//console.log(b); // throws ReferenceError: Cannot access 'b' before initialization due to temporal dead zone
let b = 20;
console.log(b); // prints 20

//console.log(c); // throws ReferenceError: Cannot access 'c' before initialization due to temporal dead zone
const c = 30;
console.log(c); // prints 30
//to release the TDZ we need to declare the variable at the top before using it.

//Function declaration Hosting (only possible with the named function not with function expression or arrow function)

hoistExample(); // prints "Function hoisting works!"
function hoistExample(){
    console.log("Function hoisting works!");
}

//fun(); // reference error Cannot access 'fun' before initialization
let fun = function(){ //
    console.log("Function hoisting does not work with function expressions!");
}

//arrowFun(); // reference error Cannot access 'arrowFun' before initialization
let arrowFun = () => {
    console.log("Function hoisting does not work with arrow functions!");
}

// using var with function expression


funE(); // typescript error: funE is not a function
var funE = function(){
    console.log("Function hoisting works with var function expression!");
}

var funE = function(){
    console.log("Function hoisting works with var function expression!");
}
funE(); // prints "Function hoisting works with var function expression!"
