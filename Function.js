//Function
//Declaration And calling
function newUser(){
    console.log("hello");
}
newUser();


let p = {name:"sabari",age:20};
function nU(){
    console.log("Hello"+" "+p.name+", "+"your age is"+" "+p.age);
}   
nU();
for(let i=0;i<5;i++){
    nU();
}

//using & passing the parameter
function nU(uName,uAge){
    console.log("Hello"+" "+uName+", "+"your age is"+" "+uAge);
}   
nU("sabari",35);

//default parameter/argument
function nU(uName="ThisIsDefaultName",uAge="ThisIsDefaultAge"){
    console.log("Hello"+" "+uName+", "+"your age is"+" "+uAge);
}   
nU("sabari",35);
nU(undefined,45);

let na = "sabari";
let res = na || "karan";
console.log(res);
