//Return Type
function area(a,b){
    return a*b;
}
area(10,20);

//for printing
function area(a,b){
    return a*b;
}
console.log(area(10,20));

function area(a,b){
    return a*b;
}
let res = area(30,40)
console.log(area(10,20),res);

//with condtions
function area(a,b){
    let cond = true;
    if(cond = true){
        return a*b;
    }
    else{
        return  null;
    }
}
console.log(area(10,20));

//wont return multiple value
function area(a,b){
    return (a*b,"hello",450,true);
}
console.log(area(10,20));

//Non return Type: (default value is undefined because to return statement)
function name(){
    console.log("this is an non return statement!");
}
name();
let result = name();
console.log(result);



