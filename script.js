console.log("Hello, again!");
// single line comment

/*
multi 
line 
comment
*/


//FUNCTION
/*
functions are reusable blocks of code that can be called upon to perform a specific task. 
*/

// declare a function
function bakeCookies() {
    console.log("Prepare the dough");
    console.log("Preheat the oven");
    console.log("Bake the cookies");
    console.log("Let them cool");
    console.log("Enjoy your cookies!");
}

// call the function
bakeCookies();

function sayHello(name) {
    console.log("Hello, I'm " + name + "!");
}

sayHello("Charlie");
sayHello("Bella");

function calculateSquareArea(length, width) {
    // this function actually returns an output
    return length * width;
}

function tellArea(area) {
    console.log("The area is: " + area + " square units.");
}



//VARIABLES (Bien So)
/*
Variables are containers for storing data values.
*/

//Declare a variable
let humanName;
let food;
let x, y, isTrue;
//Initialize a variable
humanName = "Charlie"; // data type: string
food = "bim ca bim"; // data type: string
x = 1; // data type: number (integer)
y = -0.5; // data type: number (float)
isTrue = true; // data type: boolean

//declare and initialize a variable
let total = 5;




// OPERATORS
/*
math operators
+ addition
- subtraction
* multiplication
/ division
% modulus (remainder)
*/

total = x + y;
console.log(total);
console.log(total * 4);
console.log(humanName + " likes " + food + ".");
/* 
shortcut operators 
+= addition assignment
-= subtraction assignment
*= multiplication assignment
/= division assignment
%= modulus assignment
++ increment
-- decrement
*/

total += 10; // total = total + 10
console.log(total);
total *= 2; // total = total * 2
console.log(total);
total++; // total = total + 1
console.log(total);
total--; // total = total - 1
console.log(total);
/*
comparison operators
=assignment
== equal to
=== equal value and equal type
!= not equal
!== not equal value or not equal type
> greater than
< less than
>= greater than or equal to
<= less than or equal to
*/

let tmp = 10;
tmp = 5;
console.log(tmp);
console.log(tmp == 5);
console.log(tmp < 1);
console.log(tmp == "5"); // equal value, not equal type --> still true
console.log(tmp === "5"); // equal value, not equal type --> false
/*
variables vs constants

let variable
const constant
var variable (deprecated)
*/
let myVariable = "Hello"; // declare a variable
const myConstant = "World"; // declare a constant
console.log(myVariable + " " + myConstant); 
myVariable = "Hi"; // redesign the variable
console.log(myVariable + " " + myConstant); 
// myConstant = "Everyone"; // this will throw an error because constants can not be reassigned

// DOM - DOCUMENT OBJECT MODEL
/*
DOM is a representation of the HTML structure of the page
*/
console.log(document);
console.log(document.querySelector("h1")); // log the first h1 element

const myHeading = document.querySelector("h1");
myHeading.textContent = "Hello, DOM!";
myHeading.style.color = "blue";
myHeading.style.fontSize = "60px";

// this is the preferred/easier way to select elements - using its id
document.getElementById("demo").textContent = "This text was changed by JS!";
document.getElementById("demo").style.color = "red";




// EVENTS & EVENTS LISTENERS
/*
Events are actions that occur in the browser, such as a user clicking a button or moving the mouse.
*/
document.body.addEventListener("click", function() {
    document.body.style.backgroundColor = "lightblue";
});

const myButton = document.getElementById("btn");
const myOutput = document.getElementById("output");
myButton.addEventListener("click", function() {
    myOutput.textContent = "You clicked the button.";
    myOutput.style.color = "green";
    alert("UI changed.");
});