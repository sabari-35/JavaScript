//Currying function

//fun(a,b,c) // normal/uncurrying function
function fun(a,b,c){
    console.log( a+b+c );
}
fun(10,20,30);

//fun(a)(b)(c) // currying function

function curryFun(a){
    console.log("this is A function returning another function");
    return function(b){
        console.log("this is B function returning another function inside another function");
        return function(c){
            console.log(a+b+c);
            console.log("this is C function inside B function inside A function");
        }
    }
}
curryFun(10)(30)(50); // chaining of functions

//storing in variables
let res1 = curryFun(100);
let res2 = res1(200);
res2(300);
console.log(res2); // first function call