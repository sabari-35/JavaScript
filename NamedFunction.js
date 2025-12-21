//Function types(named functions,anonymous function,arrow function)
//Named Function

function NamedFunction(){
    console.log("this is an named function");
}
NamedFunction();


//Anonymous Function
var sayHello = function () {
    console.log("this is an anonymous function");
}
sayHello();// call with variable name
var sayHello1 = function (a,b) {
    console.log("the sum is : ",(a+b));
}
sayHello1(10,20);


//Arrow Function
var sum = () => {
    console.log("this is an Arrow function");
}
sum();
var sum1 = (a,b) => {
    console.log("the sum is "+(a*b));
}
sum1(40,50);
var sum2 = (a,b) => console.log("the sum is "+(a*b)); // if only 1 statement there is no need to provide the curly braces
sum2(40,50);
var sum3 = a => console.log("The number is "+(a));// if we pass only one variable then no to need parenthesis as well
sum3(20);


let firstName = "sabari";
var Temp = fname => {
    return fname;
    // console.log(fname);
}
// console.log(Temp(firstName));
let res = Temp(firstName);
console.log(res); 