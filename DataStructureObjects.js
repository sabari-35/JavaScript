//Objects 

let userProfile = 
{
    name:"sabari",
    age:20,
    studing:true,
    someThing: (function(){
        console.log("this is function inside an object");
        return "somthing!";
    })()
};
console.log(userProfile)
userProfile.someThing;
let som = userProfile.someThing;
console.log(som);

let vehi = 
{
    "name" : "BMW",
    price : 20000,
    "seater type" : ["two","three","four"]
}
console.log(vehi.name);
console.log(vehi["name"]);
console.log(vehi["price"]);
console.log(vehi["seater type"][0]);

//shorthand assign property/ Dynamic property

let uName = "sabari";
let age = 20;
//using same variable name inside an object

let newItem = "email";//dynamic property    
let prof =
{
    uName, // {kay - uName: value - uName's value};
    age,
    ["newItem"] : "sabarisap.23civil@kongu.edu", // cant directly access using (.) access using array literal
    [newItem] : "sample.23civil@kongu.edu"
}
console.log(prof);
// console.log(prof["newItem"]) // access using array literal
// console.log(prof.newItem);// acces using (.)

console.log(prof.newItem); //prints sabari's mail
console.log(prof[newItem]); // prints sample mail
console.log(prof["newItem"]); // prints sabari's mail



