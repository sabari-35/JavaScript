//var,let,const: (how scope works by these keyword):
//var-(functional scope as well as global statemnt)
function fnc(){
    if(true){
       if(true == 1){
         var mem = "i am an functional variable";
        console.log(mem);
       }
        console.log(mem);
    }
    console.log(mem);
}
fnc();
//let,const -(block scope)
function blck1(){
    if(true){
        let vari1 = "i am block scope variable-(let)"; // can be accessed
        console.log(vari1);
    }
   // console.log(vari1);// cannot be accessed
}
blck1();

function blck2(){
    if(true){
        const vari2 = "i am block scope variable-(const from block 2)"; // can be accessed
        console.log(vari2);
    }
    //console.log(vari2);// cannot be accessed
}
blck2();

//can be accessed inside of nested block-(let,const)
function blck3(){
    const vari3 = "i am block scope variable-(const from block 3)"; // can be accessed anywhere inside the block
    if(true){
        console.log(vari3);// can be accessed
    }
    console.log(vari3);// can be accessed 
}
blck3();

//Global scope 
var glb = "I am global variable!";
let blc = "I am let-block variable";
const blc2 = "I am const-block variable";

// console.log(window.glb); // will through error in terminal should render in the UI only
// console.log(window.blc);// only var has an access globally // defaultly it will be undefined
// console.log(window.blc2); // let,const are accessable only inside the block// defaultly it will be undefined


var test1 = 10;
let test2 = 20;
const test3 = 30;
function GlobalTest(){
    var test1 = 100;
    let test2 = 200;
    const test3 = 300;
    function innerTest(){
        var test1 = 1000;
        let test2 = 2000;
        const test3 = 3000;
        console.log(test1+test2+test3);
    }
    innerTest();
    console.log(test1+test2+test3);
}
GlobalTest();
console.log(test1+test2+test3);

