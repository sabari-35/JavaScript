//Arrays - homo+hetero and flexible

let sub = ["tamil","english","maths","science","social"];
for(let i=0;i<sub.length;i++){
    console.log("Subject: " + sub[i]);
}

//to find the length of the array
console.log("Number of subjects: " + sub.length);

// last index
console.log(sub.lastIndexOf()); // or sub.lenght-1;

let arr = [1,"sam",true,null,undefined,{name:"sabari"}];

//Array Constructor

let neww = new Array();
neww[0] = "hello";
neww[1] = "hi";

console.log(neww);

//Dense array sparse array
let DenseArray = [1,2,3,4,5]; // contiguous Memory Location
//formula  =  BaseAddr +(index * sizeof(int));

//Sparse array
let SparseArray = [1,2,,3,4];
console.log(SparseArray); //empty at 3rd index
//To overCome this - use hash table/hash map

