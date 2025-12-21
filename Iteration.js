//Iteration

let names = ["sabari","sab","s"];
for(let i=0;i< names.length;i++){
    console.log(names[i]);
}

let name = "Sabarisa P";
for(let i=0;i< name.length;i++){
    console.log(name[i]);
}

//for-of / for-in

let arr = [1,2,3,4,4,5,6,6,7,8];
for(let va of arr){ //for-of va-iterator ,arr - points to
    console.log(va);
}
let st = "hello";
for(let v of st){
    console.log(v);
}

function* gen(){
    yield 1;
    yield 2;
    yield 3;
}
let res = gen();

for(let val of res){
    console.log(val);
}

