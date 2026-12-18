console.log("pw");
let highScore=200;
console.log(highScore);
console.log("highscore");
let pwcoursePrice=2000;
let gst=36;
let finalPurchaseAmount= pwcoursePrice + gst;
console.log("Final amount to be paid: ", finalPurchaseAmount);
let pwDSAcourse=5000;
console.log("Final amount to be paid for dsa course: ", pwDSAcourse+ gst );

// operators
// both arithematic and assignment operators
let value1=true;
let value2=false;
let value3=true;
let value4=false;
console.log(value1&&value3);
// allow login if both are true and dont if any one is false (use && operation)
let isLoggedIn=true
let cardDetails=false
console.log( isLoggedIn && cardDetails);
// allow login if any one is true (use || or operation)
let isLoginEmail=true
let isLoginGmail=false
console.log( isLoginEmail || isLoginGmail );

// loops and conditions
// if condition
let age=17
if(age>=18){
    console.log("you are allowed to vote");   
}
else{
    console.log("you are not allowed to vote");  
}
// if else condition
let signal= "red"
if(signal==="red"){
    console.log("stop");
}
else if(signal==="green"){
    console.log("go");    
} 
else{
    console.log("wait");
}
// switch case
let user="user"
switch(user){
    case ("admin"):
        console.log("he is admin");
        break
    case ("user"):
        console.log("he is user");
        break
    case ("manager"):
        console.log("he is manager");
    default: 
        console.log("error");     
}
// loops
// do while
age=15
do{
    console.log("hey i am sanjana");
    age++;
}
while(age<=18);

console.log("age now is ",age);
// for loop
for(let i=1; i<=10; i++){
    console.log(i);   
}
// while loop
while (age<=20){
    console.log("age is",age);
    age++
}
// ternary condition
let isloggedIn = false;
isloggedIn ? console.log("HOMEPAGE") : console.log("PLEASE LOGIN KRLE BHOSDIKE");


