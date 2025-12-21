    //JavaScript Concepts
    
    //    Full Stack Development Overview
    //    Javascript Features & Characteristics
    //    How to use Javascript in HTML
    //    Introduction of Programming Language 
    //    Keywords
    //    Redeclare & Reinitializing
    //    Data types
    //    Operators
    //    Post Pre Increment
    //    Assignment Operators
    //    Logical Operator
    //    Concatenate & Template String
    //    Type Conversion
    //    Control Statement
    //    Switch Statement
    //    Nested if Statement
    //    Looping Statement
    //    While Loop
    //    Do while 
    //    Function 
    //    Return Type & Non Return Type
    //    Variable Declaration 
    //    Function Type
    //    Hoisting
    //    Currying Function 
    //    Closure Function & Self invoked Function 
    //   Generator Function
    //    Array
    //    Object
    //    Iteration
    //    Spread & Rest Operator
    //    Destructing
    //    Array method
    //    Array Method  (Concat,Slice,Flat,fill)
    //    Array Method (Reverse,sort,include,join & string)
    //    Array Method (Index of, last index of)
    //    Higher Order method
    //    Higher Order method (Filter Vs find)
    //    Higher Order Method (Sort,some,every)
    //    Higher Order method (Reduce method)
    //    String Method
    //    Date object and math object
    //    Object method and Inheritance
    //    Function method (call, apply, bind)
    //    Dep copy And Shallow Copy
    //    Synchronous javascript vs Asynchronous javascript
    //    Promise
    //    Async - Await
    //    Fetch API
    //    Modules
    //    DOM
    //    Traversing Element Event
    //    Manipulating Elements
    //    Event handler Vs Event Listener
    //    Project 1 (Calculator) 
    //    Project 2 ( form Validation)
       
       
       // variable declaration in javascript with keywords (var,let,const)
        var userName = "sabari";
        let passWord = "sabari@2006"
        const mail = "sabarisap.23civil@kongu.edu"
        console.log(userName);
        console.log(passWord);
        console.log(mail);

        //rules for idendifiers(variable)
        //1. should not start with number
        //var 1name1 = "sabari";//incorrect 
        var name1 = "sabari"; // correct
        //2. should not contain special characters except _ and $
        //let @name = "karan";//incorrect
        let $name = "pranesh";//correct
        //3. should not be a reserved keyword
        //var var = "hello"; // incorrect
        var myVar = "hello"; // correct
        //4. should be meaningful
        var userAge = 20; // correct
        
        //Scripting types in javascript
        //Should not use both internal and external script together, the external script will override the internal script

        //Types of cases in javascript
        //1. camelCase (variable and function names)
        var myNameIs = "sabari";
        //2. PascalCase(class names)
        var MyNameIs = "sabari";
        //3. snake_case
        var my_name_is = "sabari";
        var MY_NAME_IS = "sabari"; 

        //difference between var, let and const
        //var - function scoped, can be re-declared and re-initialized
        var name = "sabari";// declaration and initialization
        var name; //declaration
        name = "sabari"; // initialization
        var name = "karan"; //re-declaration and re-initialization
        name = "saran"; // re-initialization

        //let - block scoped, can be re-initialized but cannot be re-declared
        let age = 20; //declaration and initialization
        //let age; //declaration (incorrect)
        age = 21; //initialization
        //var age = 22; //re-declaration (incorrect)
        age = 23; //re-initialization

        //const - block scoped, cannot be re-declared and cannot be re-initialized
        const pi = 3.14; //declaration and must be initialized
        //const pi; //declaration (incorrect) 
        //pi = 3.1415; //initialization (incorrect)
        //const pi = 3.14159; //re-declaration (incorrect)
        //pi = 3.141592; //re-initialization (incorrect)

        //printing statements
        let Mine = "sabari from printing statements";
        //prints in the console
        console.log(Mine);
        //pop-up without an cancel btn
        //alert(Mine);
        //both just write in the webpage
        //document.write(Mine);
        //document.writeln(Mine);
        //pop-up with an cancel btn
        //confirm(Mine);
        //getting input from the user
        let UserAge;
        //UserAge = prompt("Enter Your Age: ");
        console.log(UserAge);
        //document.writeln(UserAge);
        let use;
        //prints the error
        console.error(use);
        //prints the warn
        console.warn(use);
        //to clear the output
        console.clear();

        //DataTypes
        //primitive dataTypes(number,string,boolean,NULL,undefined)
        //number
        var num = 20;
        var num = 20.20;
        //String
        let char = "I am sabari";
        char = 'I am sabari';
        char = `I am sabari`;
        //Boolean
        let cond = true;
        cond = false;
        //Undefined
        let unDefined;
        unDefined = undefined;
        //NULL
        let someThing = null;

        //comments
        //single line command
        /*
            multiLine Command        
            this is js course
        */

        //non-primitive dataTypes or referenceType(object)
        //array
        let MultiNames = ["Sabari","Karan","Saran","Pranesh"];
        console.log(MultiNames)
        console.log(MultiNames[0]);//using index
        console.log(MultiNames.length);//finds the lenght of the array

        //object(key:value pair)
        let vehicle = {
            brand : "bmw",
            type : "4X4",
            wheelDrive: 4,
            onRoadprice : 500000
        }
        console.log(vehicle);
        console.log(vehicle.brand,vehicle.onRoadprice,vehicle.wheelDrive);
        //DefaultValue
        let auth = "Success!";
        console.log(auth || "Error:(");

        //Operators
        //(Arithmetic,comparision,logical,relational)
        //Arithmetic
        var a1 =10,b1=20;
        console.log(a1+b1);
        console.log(a1-b1);
        console.log(a1*b1);
        console.log(a1/b1);//quotient
        console.log(a1%b1);//remainder
        console.log(a1**b1);

        //Increment/Decrement
        //++
        var inc = 20;
        console.log(inc++); //inc++ -> inc = inc + 1;(post  inc: first substitute then increment)
        console.log(++inc);//(pre inc: first increment then substitute)
        var dec = 30;
        console.log(dec--); //dec-- -> dec = dec - 1;(post dec: first substitute then decrement)
        console.log(--dec); //(pre dec: first decrement then substitute)

        //Assignment Operator
        let AgE = 20;
        //Addition
        AgE += 20;
        //Subtract
        AgE -= 20;
        //Multiplication
        AgE *= 3;
        //Division
        AgE /= 2;
        //Modulus
        AgE %= 2;
        //Exponential
        AgE **= 2;

        //Relational Operator
        console.log(10<20);
        console.log(20>10);
        console.log(10<=10);
        console.log(10>=20);
        console.log(10 == 10);
        console.log(10 === '10');//strict equal (compare along with the datatype)
        console.log(10 != 10);
        console.log(10 !== 10);//strict not-equal (compare along with the datatype)

        //Logical Operator
        //&&
        let _age = 18;
        console.log(_age>=18 && _age!==0);

        // ||
        console.log(_age >=18 || _age <18);

        // !
        console.log(!(_age >=18));

        //Concadination and Template string
        //Concadiation
        let Num =5,first =1;
        console.log("hello sabari" + " " + "welcome to ths js course!");
        console.log(Num + "X" + first + "=" + Num*first);
        //Template String/Template Literal
        console.log(`Hello ${name}, you're logged in successfully`);
        console.log(`${Num} X ${first} = ${Num*first}`);

        //TypeConversion
        //(Implicit/Explicit)
        //Implicit
        //String (string + anything will be string)
        console.log("100" + 10);
        console.log("100" + undefined);
        console.log("100" + null);
        console.log("100" + true);
        console.log("100" + [1,2]);
        console.log("100" + {roll:20});
        //Number
        console.log(100 + 10);
        console.log(100 + undefined);
        console.log(100 + null);
        console.log(100 + true);
        console.log(100 + [1,2]);
        console.log(100 + {roll:20});
        //Boolean
        console.log(true + 10);
        console.log(true + undefined);
        console.log(true + null);
        console.log(true + true);
        console.log(true + [1,2]);
        console.log(true + {roll:20});
        console.log("as" - 10);//Nan
        console.log("as" * 10);//Nan
        console.log("" + 12);//12

        //Explicit Conversion
        //Number
        console.log(Number("10")+10);
        console.log(Number("")+10);
        console.log(Number("abc"));
        console.log(Number(true));
        console.log(Number(undefined));
        console.log(Number([1,2]));
        console.log(Number({}));
        //Boolean
        console.log(Boolean("10")+10);
        console.log(Boolean("")+10);
        console.log(Boolean("abc"));
        console.log(Boolean(true));
        console.log(Boolean(undefined));
        console.log(Boolean([1,2]));
        console.log(Boolean({}));
        console.log(Boolean(Infinity))
        console.log(Boolean(-Infinity))
        console.log(Boolean(NaN));
        //String
        console.log(String("10")+10);
        console.log(String("")+10);
        console.log(String("abc"));
        console.log(String(true));
        console.log(String(undefined));
        console.log(String([1,2]));
        console.log(String({}));

        








