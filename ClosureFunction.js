// Closure Function - A closure is a function that has access to its own scope, the outer function's scope, and the global scope, even after the outer function has returned.

function outerFunction(){
    let outerVar = "I am from outer function";
    function innerFunction(){
        console.log("This is the inner function accessing outer function's variable: "+outerVar);
    }
    return innerFunction;
}
let res = outerFunction(); // calling outer function will not execute inner function
res(); // calling the returned inner function will execute it and access outerVar