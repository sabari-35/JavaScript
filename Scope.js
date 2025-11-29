//var,let,const: (how scope works by these keyword):
//var-(functional scope as well as global statemnt)
function fnc(){
    if(true){
        var mem = "i am an functional variable";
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

