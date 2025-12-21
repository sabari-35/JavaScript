// Self Invoke Function 
// also called as IIFE(Immediately Invoked Function Expression)

function nor(){
    console.log("this is a normal function");
}
for(let i=0;i<3;i++){
    nor();
}


//Self Invoke Function
(function selF(){
    console.log("this is a self invoke function");
})(); // invoking immediately

//with parameters
// (function selF2(name,age){
//     console.log("Hello"+" "+name+", "+"your age is"+" "+age);
// })("sabari",20);

(function selF2(name,age){
    console.log("Hello"+" "+name+", "+"your age is"+" "+age);
})("sabari",20);
// selfF2("karan",25);  // reference error as the function is not defined in the global scope due to self invoking nature (auto cleanup after execution)

