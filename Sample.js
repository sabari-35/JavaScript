//Arrays 

let sub = ["tamil","english","maths","science","social"];
for(let i=0;i<sub.length;i++){
    console.log("Subject: " + sub[i]);
}

//to find the length of the array
console.log("Number of subjects: " + sub.length);

//to access a particular index
console.log("First Subject: " + sub[0]);
console.log("Last Subject: " + sub[sub.length-1]);

//to add an element at the end
sub.push("computer");
console.log(sub);

//to remove an element from the end
sub.pop();
console.log(sub);

//to add an element at the beginning
sub.unshift("art");
console.log(sub);

//to remove an element from the beginning
sub.shift();
console.log(sub);

//to find the index of an element
let index = sub.indexOf("science");
console.log("Index of science: " + index);

//to remove an element from a particular index
sub.splice(2,1); //removes 1 element at index 2
console.log(sub);

//to convert array to string
let str = sub.toString();
console.log("Array as string: " + str);

//to join array elements with a separator
let joined = sub.join(" - ");
console.log("Joined array: " + joined); 

//to slice a portion of the array
let sliced = sub.slice(1,4); //from index 1 to 3
console.log("Sliced array: " + sliced);

//to iterate using forEach
sub.forEach(function(item, index){
    console.log("Subject at index " + index + ": " + item);
});

//to map array to a new array
let upperSub = sub.map(function(item){
    return item.toUpperCase();
});

console.log("Uppercase Subjects: " + upperSub);

//to filter array based on a condition
let filteredSub = sub.filter(function(item){
    return item.length > 5;
});

console.log("Filtered Subjects (length > 5): " + filteredSub);

//to reduce array to a single value
let totalLength = sub.reduce(function(accumulator, item){
    return accumulator + item.length;
}, 0);

console.log("Total length of all subject names: " + totalLength);

//to check if any element meets a condition
let hasLongSubject = sub.some(function(item){
    return item.length > 7;
});

console.log("Is there any subject with length > 7? " + hasLongSubject);

//to check if all elements meet a condition
let allShortSubjects = sub.every(function(item){
    return item.length < 10;
});

console.log("Are all subjects with length < 10? " + allShortSubjects);  
//to find an element
let foundSubject = sub.find(function(item){
    return item.startsWith("s");
});
console.log("First subject starting with 's': " + foundSubject);

//to find index of an element based on a condition
let foundIndex = sub.findIndex(function(item){
    return item.startsWith("m");
});
console.log("Index of first subject starting with 'm': " + foundIndex);
//to sort the array
sub.sort();
console.log("Sorted Subjects: " + sub);
//to reverse the array
sub.reverse();
console.log("Reversed Subjects: " + sub);
//to concatenate two arrays
let moreSub = ["physical education","music"];
let allSub = sub.concat(moreSub);
console.log("All Subjects: " + allSub);
//to clear the array
sub.length = 0;
console.log("Cleared Subjects: " + sub);
//Restoring original array
sub = ["tamil","english","maths","science","social"];
//to check if an array includes an element
let includesMaths = sub.includes("maths");
console.log("Does subjects include 'maths'? " + includesMaths);
//to fill an array with a static value
let filledArray = new Array(5).fill("empty");
console.log("Filled Array: " + filledArray);
//to create an array from a string
let strArray = Array.from("hello");
console.log("Array from string: " + strArray);
//to flatten a nested array
let nestedArray = [1, [2, [3, 4]], 5];
let flatArray = nestedArray.flat(2);
console.log("Flattened Array: " + flatArray);
//to find the last index of an element
sub.push("maths");
let lastIndex = sub.lastIndexOf("maths");
console.log("Last index of 'maths': " + lastIndex);
//to copy within the array
let copyArray = ["a","b","c","d","e"];
copyArray.copyWithin(0,3,5);
console.log("Copy Within Array: " + copyArray);
//to get array keys
let keys = sub.keys();
for(let key of keys){
    console.log("Key: " + key);
}
//to get array values
let values = sub.values();
for(let value of values){
    console.log("Value: " + value);
}
//to get array entries
let entries = sub.entries();
for(let entry of entries){
    console.log("Entry: " + entry);
}
//to check if an object is an array
let isArray = Array.isArray(sub);
console.log("Is 'sub' an array? " + isArray);
//to create an array using Array.of
let arrayOf = Array.of(1,2,3,4,5);
console.log("Array of: " + arrayOf);
//to find the last element of the array
let lastElement = sub[sub.length - 1];
console.log("Last Element: " + lastElement);
//to find the first element of the array
let firstElement = sub[0];
console.log("First Element: " + firstElement);
//to clear all elements from an array
sub.splice(0, sub.length);
console.log("Cleared Subjects using splice: " + sub);
//Restoring original array
sub = ["tamil","english","maths","science","social"];
//to create a multidimensional array
let multiArray = [
    ["tamil","english"],
    ["maths","science"],
    ["social","computer"]
];
console.log("Multidimensional Array: " + multiArray);
//to access elements in a multidimensional array
console.log("Element at [1][0]: " + multiArray[1][0]);
console.log("Element at [2][1]: " + multiArray[2][1]);
//to iterate through a multidimensional array
for(let i=0;i<multiArray.length;i++){
    for(let j=0;j<multiArray[i].length;j++){
        console.log("Element at [" + i + "][" + j + "]: " + multiArray[i][j]);
    }
}
//to flatten a multidimensional array
let flattenedMultiArray = multiArray.flat();
console.log("Flattened Multidimensional Array: " + flattenedMultiArray);
//to find the maximum value in an array
let numArray = [10, 5, 20, 15];
let maxValue = Math.max(...numArray);
console.log("Maximum Value: " + maxValue);
//to find the minimum value in an array
let minValue = Math.min(...numArray);
console.log("Minimum Value: " + minValue);
//to shuffle an array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }   
    return array;
}
let shuffledSub = shuffleArray([...sub]);
console.log("Shuffled Subjects: " + shuffledSub);
//to create an array using spread operator
let spreadArray = [...sub];
console.log("Array using spread operator: " + spreadArray);
//to perform binary search on a sorted array
function binarySearch(array, target) {
    let left = 0;
    let right = array.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (array[mid] === target) {
            return mid;
        } else if (array[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}
let sortedSub = [...sub].sort();
let searchIndex = binarySearch(sortedSub, "science");
console.log("Index of 'science' in sorted array: " + searchIndex);
//to remove duplicates from an array
let dupArray = ["tamil","english","maths","science","maths","social","english"];
let uniqueArray = [...new Set(dupArray)];
console.log("Array with duplicates removed: " + uniqueArray);
//to group array elements by a key
let people = [
    {name: "Alice", age: 25},
    {name: "Bob", age: 30},
    {name: "Charlie", age: 25},
    {name: "David", age: 30}
];  
let groupedByAge = people.reduce((group, person) => {
    const { age } = person;
    group[age] = group[age] ?? [];
    group[age].push(person);
    return group;
}, {});
console.log("People grouped by age: " + JSON.stringify(groupedByAge));
//to flatten and map an array
let nestedNums = [1, 2, [3, 4], [5, 6]];
let flatMapped = nestedNums.flatMap(num => Array.isArray(num) ? num : [num]);
console.log("Flattened and Mapped Array: " + flatMapped);

//to create an array of specified length with values
let lengthArray = Array.from({length: 5}, (_, index) => index + 1);
console.log("Array of specified length with values: " + lengthArray);
//to perform intersection of two arrays
let arrayA = [1, 2, 3, 4, 5];
let arrayB = [4, 5, 6, 7, 8];
let intersection = arrayA.filter(value => arrayB.includes(value));
console.log("Intersection of two arrays: " + intersection);
//to perform union of two arrays    
let union = [...new Set([...arrayA, ...arrayB])];
console.log("Union of two arrays: " + union);

//to perform difference of two arrays
let difference = arrayA.filter(value => !arrayB.includes(value));
console.log("Difference of two arrays (A - B): " + difference);

//to chunk an array into smaller arrays 
function chunkArray(array, size) {
    const chunked = []; 
    for (let i = 0; i < array.length; i += size) {
        chunked.push(array.slice(i, i + size));
    }
    return chunked;
}
let chunkedArray = chunkArray(sub, 2);
console.log("Chunked Array: " + JSON.stringify(chunkedArray));
//to rotate an array by n positions
function rotateArray(array, positions) {
    const len = array.length;
    positions = positions % len;
    return array.slice(-positions).concat(array.slice(0, len - positions));
}
let rotatedArray = rotateArray(sub, 2);
console.log("Rotated Array by 2 positions: " + rotatedArray);
//to find the mode of an array
function findMode(array) {
    const frequency = {};   
    let maxFreq = 0;
    let mode;
    for (const item of array) {
        frequency[item] = (frequency[item] || 0) + 1;
        if (frequency[item] > maxFreq) {
            maxFreq = frequency[item];
            mode = item;
        }
    }
    return mode;
}

let modeArray = ["tamil","english","maths","science","maths","social","english","maths"];
let mode = findMode(modeArray);
console.log("Mode of the array: " + mode);

//to calculate the median of an array
function findMedian(array) {
    const sorted = [...array].sort((a, b) => a - b);
    const len = sorted.length;
    const mid = Math.floor(len / 2);
    return len % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

let medianArray = [10, 5, 20, 15, 30];
let median = findMedian(medianArray);
console.log("Median of the array: " + median);