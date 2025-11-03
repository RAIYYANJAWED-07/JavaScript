//7. Ask user’s age and check if eligible to vote If age >= 18 → “Eligible”, else → “Not eligible”
let userage = prompt("enter your age:");

if(userage >= 18){
    console.log("Eligible");
}else{
    console.log("Not eligible");
}



//8. Print multiplication table of 5 Use loop to print 5 × 1 to 5 × 10.
for (let i = 1 ; i < 11 ; i++){
    console.log(`5 x ${i} = ${5*i}`);
}


//9. Count how many numbers between 1 and 15 are greater than 8 Loop and count conditionally.
let count = 0;
for (let i = 1 ; i < 16 ; i++){
    if(i > 8){
        count ++;
    }
}
console.log(count); //7


// 10. Ask user for password and print access status Hardcoded correct password. Compare with user input.
let password = "password1234";
let userpass = prompt("enter correct password");

if(userpass === password){
    console.log("Access granted");
}else{
    console.log("Access denied");
}


//Level 2 – Slightly Tougher but Logical
//11. Allow only 3 attempts to enter correct password If user gets it right early, stop. If not → “Account locked”
let correctPassword = "password1234";
let userPassword = prompt("enter correct password:");

for(let i =1 ; i < 4 ; i++){
    if(userPassword === correctPassword){
        console.log("ACCESS GRANTED");
        break;
    }
    else{
        prompt("enter password again!.....")
    }
    console.error("account locked");
}



//12. Ask user for words until they type “stop”. Count how many times they typed “yes” Loop until "stop" is typed. Count "yes".
let yesCount = 0;
while(true){
    let userInput = prompt("Type a word (type 'stop' to end):");
    if(userInput === "stop"){
        break;
    }
    if(userInput === "yes"){
        yesCount++;
    }
}
console.log(`You typed "yes" ${yesCount} times.`);


//13. Print numbers divisible by 7 from 1 to 50 Use modulo % and loop.
for(let i = 1; i < 51; i++){
    if( i % 7 === 0){
        console.log(i);
    }
}



//14. Sum of all odd numbers from 1 to 30 Add only odd numbers. Print final sum.
let sum = 0;
for(let i = 1; i < 31; i++){
    if(i % 2 !== 0){
        sum++;
    }
}
console.log(sum);



//15. Keep asking number until user enters an even number Use while loop. Stop only if input is even.
let number = Number(prompt("Enter a number:"));
while (number % 2 !== 0) {
  number = Number(prompt("Enter an even number:"));
}
console.log("You entered an even number:", number);




//16. Print numbers between two user inputs Input start and end using prompt() → print all between.
let start = Number(prompt("Enter the start number:"));
let end = Number(prompt("Enter the end number:"));
for(let i = start; i<= end; i++){
    console.log(i);
}


// 17. Print only first 3 odd numbers from 1 to 20 Use loop. Stop with break after 3 odd prints.
let countodd = 0;
for(let i=1 ; i<21 ; i++){
    if(i%2 !== 0){
        console.log(i);
        countodd++;
        if(countodd === 3){
            break;
        }
    }
}



//18. Ask user 5 numbers. Count how many are positive Use loop + condition + counter.
let positiveCount = 0;
for(let i = 1; i < 6 ; i++){
    let number = Number(prompt(`Enter number ${i}`));
    if(number > 0){
        positiveCount++;
    }
}
console.log(`There are ${positiveCount} positive numbers.`);



//19. ATM Simulator – Allow 3 withdrawals Start with ₹1000 balance. Ask withdrawal amount 3 times. If enough balance → deduct Else → print “Insufficient balance”
let balance = 1000;
for(let i = 1; i <= 3; i++){
    let withdrawalAmount = Number(prompt(`Enter withdrawal amount for attempt ${i}:`));
    if(withdrawalAmount <= balance){
        balance -= withdrawalAmount;
        console.log(`Withdrawal of ₹${withdrawalAmount} successful. Remaining balance: ₹${balance}`);
    }else{
        console.log("Insufficient balance");
    }
}



