//Flow Control Statement(Conditional/Looping)
//Conditional Statement
//if
let present = true;
if(present === true){
    console.log("Presence");
}

//if-else
let age = 18;
if(age>= 18){
    console.log("You're Eligible");
}
else{
    console.log("You're Not Eligible");
}

//if-else if-else
let track = 'Loading';
if(track === 'Loading'){
    console.log("You're On loading State");
}
else if(track === "logged")
{
    console.log("You're logged in")
}
else{
    console.log("You Got Error while logging in");
}

//Switch
track = 0;
switch(track){
    case "Loading" :
        console.log("You're On loading State");
        break;
    case "Logged In":
        console.log("You're logged in");
        break;
    case "Error":
        console.log("You Got Error while logging in");
        break;
    default:
        console.log("Network Fialed");
}

//Fall through Method
let day = "Monday";
switch(day){
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday" : console.log("It is an weekDay");
    break;
    case "Saturday":
    case "Sunday":console.log("It is an weekEnd");
    default:
    console.log("Enter an Valid Day :(");
}

//Nested If
let h=150;
let _age = 18;
let w = 68;

if(_age>=18){
    console.log("you can enter further!");
    if(h>=150){
        console.log("Congrats you're selected for further rounds :)");
        if(w > 60){
            console.log("You're Seleted by considering all rounds:))")
        }
        else{
            console.log("Oops,Sorry!")
        }
    }
    else{
        console.log("Sorry to say this! You got eliminated :(");
    }
}
else{
    console.log("Better Luck Next Time");
}

//Ternary Operator

age >=18 ? console.log("You're Eligible to vote!"):console.log("You're not eligible to Vote :(");