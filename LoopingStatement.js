//Looping Statements
//for loop(number of iterations known)
for(let i=1;i<=10;i++){
    console.log(i);
}

//while loop(number of iterations known)
i=1;
while(i<=10){
    console.log(i+100);
    i++;
}

//do-while loop(print statement first then only checks the condition)
i=1;

do{
    console.log(i);
    i++;
}
while(i<=20);


//Continue(Skips the current iteration and move on to the next)
for(i=0;i<=100;i++){
    if(i%2 === 0){
        continue;
    }
    else
        console.log(i);
    
}

//Break(come out of the loop/exits the loop)
for(i=0;i<=100;i++){
    if(i === 30) break;
    if(i%2 === 0){
        continue;
    }
    else
        console.log(i);
    
}