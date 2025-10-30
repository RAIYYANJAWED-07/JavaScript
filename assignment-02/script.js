//1. Basic Operators (Arithmetic, Assignment, Increment, Decrement,Comparison, Logical, Bitwise)
//a. Create two numbers a = 10 and b = 3.Perform and log: a + b, a - b, a * b, a / b, a % b.
let a = 10;
let b = 3;
console.log(a + b);//13
console.log(a - b);//7
console.log(a * b);//30
console.log(a / b);//3.3333333333333335
console.log(a % b);//1
//b. Write: let x = 5; x = x + 3;
//Now rewrite the same using +=.
// Do the same for -=, *=, /=.
let x = 5;
x = x + 3;
console.log(x);//8
console.log(x += 3);//11
console.log(x -= 3);//8
console.log(x *= 3);//24
console.log(x /= 3);//8
// c. let count = 5;
// Use count++ and log value before and after.
// Repeat for count–.
let count = 5;
console.log(count++);//5
console.log(count);//6
console.log(count--);//6
console.log(count);//5
// d. Compare two values: 5 == “5” and 5 === “5”.
// Observe difference.
console.log(5 == "5"); //true
// this shows true but its not because it compare the value not the type this operator is not strict with the type .
console.log(5 === "5"); //false
//this shows false because it compare the value and the type both .
// e. Check if 10 is greater than 5, less than 20, and equal to 10.
console.log(10 > 5); //true
console.log(10 < 20); //true
console.log(10 === 10); //true
// f. Try logical AND and OR:
// true && false
// true || false
// !(true)
console.log(true && false); //false
console.log(true || false); //true
console.log(!(true)); //false
// g. Predict the result of:
// (5 > 3 && 10 > 8),
// (5 > 3 || 10 < 8)
console.log((5 > 3 && 10 > 8)); //true
console.log((5 > 3 || 10 < 8)); //true
// h. Bitwise (light intro):
// Evaluate 5 & 1 and 5 | 1.
// Write result and your observation (no deep explanation needed now).
// 5 & 1 = 1
// 5 | 1 = 5
// 5 - 101(bit)
// 1 - 001(bit)
// 5 & 1 = 001 -> 1
// 5 | 1 = 101 -> 5
// & = takes only matching 1s
// | = combines all 1s from both numbers






//2. Variable Hoisting in JavaScript
// a. Predict output of:
console.log(hoist);
var hoist = 10; //undefined 
//because when we have to log the value before the the varibale is initialized it will show undefined in the case of var only .
// b. Predict output of:
// console.log(tdz);
// let tdz = 10;
// this show  Uncaught ReferenceError: Cannot access 'tdz' before initialization
//because in the let case the varibale is not hoistied it will show the error before the initialization .
//in let case there is a temporal dead zone (TDZ) where the variable is not accessible before the initialization .
//TDZ is the period between the beginning of the scope and the moment the variable is declared.
// c. Predict output of:
test()
function test() { console.log("hello") }; //hello
//in this case the function is hoisted and we can call it before the declaration .
//because in js hoisting the funtion to the top of the scope .
// d. Try writing a function expression before initialization and call it:
// hello()
// var hello = function() { console.log("hey") };
// Write what happened and why.
//TypeError: hello is not a function
//becaouse in this case the funtion is not hoisted it will show the error before the initialization .
//var hello;
//hello(); -> error : hello is not a function
//hello = function() { console.log("hey") };
//this is the flow of the code 
// Write one sentence:
// What gets hoisted?
// What does not get hoisted fully?
// Function declarations get hoisted fully.
// Function expressions and variables (declared with var, let, or const) do not get hoisted fully.






//3. Conditional Operators (if, else, else-if, ternary, switch)
// a. Take input using prompt for age.
// If age > 18 → log “Adult”.
// Else → log “Minor”.
let age = prompt("Enter your age");
age = Number(age);
if (age > 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
// b. Write a program:
// If marks >= 90 → “A grade”
// Else if marks >= 75 → “B grade”
// Else if marks >= 50 → “C grade”
// Else → “Fail”
//option 1 
//using if else statements 
// let marks = prompt("Enter your marks");
// marks = Number(marks);
// if(marks >= 90) {
//     console.log("A grade");
// } else if(marks >= 75) {
//     console.log("B grade");
// } else if(marks >= 50) {
//     console.log("C grade");
// } else {
//     console.log("Fail");
// }
//option 2 
//early return 
let marks = prompt("Enter your marks");
function number(marks) {
    if (marks >= 90) return "A grade";
    if (marks >= 75) return "B grade";
    if (marks >= 50) return "C grade";
    return "Fail";
}
console.log(number(marks));
// c. Create a variable city = “Bhopal”.
// If city is “Bhopal” → log “MP”
// Else if city is “Delhi” → log “Capital”
// Else → log “Unknown City”
let city = "Bhopal";
if (city === "Bhopal"){
    console.log("MP");
} else if (city === "Delhi"){
    console.log("Capital");
} else {
    console.log("Unknown City");
}
// d. Use ternary operator:
// Let score = 40.
// If score > 35 → “Pass” else “Fail” using a ternary.
let score = 40;
let result = score > 35 ? "Pass" : "Fail";
console.log(result); //Pass
// e. Convert this if-else into a ternary:
// if (temperature > 30) { “Hot” } else { “Pleasant” }
let temp = 35;
let tempResult = temp > 30 ? "Hot" : "Pleasant";
console.log(tempResult); //Hot
// f. Write a switch case:
// Take day number (1 to 7).
// Print the day name.
// Default case: “Invalid Day”.
let day = 7;
switch (day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}
// g. Using logical operators in condition:
// If age > 18 and country == “India” → log “Eligible for Vote”
// Else → “Not Eligible”
let yourAge = 20;
let country = "India";
if(yourAge > 18 && country === "India"){
    console.log("Eligible for Vote");
} else {
    console.log("Not Eligible");
}