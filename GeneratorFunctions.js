// Generator function - function*

function* generatorFunction() {
    yield 'First output';
    yield 'Second output'; //same as return but pauses the function
    yield 'Third output';
}
let generator = generatorFunction(); // creating generator iterating object
// for(let i=0;i<3;i++){
//     console.log(generator.next().value); // prints each yielded value
// }

console.log(generator.next().value); // First output
console.log("Different Statement");
console.log(generator.next().value); // Second output

//should not exceed the number of call compared to yield statements - will result in undefined
