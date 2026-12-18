//             FUNCTIONS!!


// function declaration
function greet(){
    console.log("hello im sanjana"); 
}
// function call
greet()
greet()

// parameter with one argument
function display(message){
    console.log(message);
}
display(); //value of argument is not passed
display("i am sanjana you bitchii gurll"); //value is passed

// passing default paramenter  value for the argumrnts if it is not defined
function displayMessage( message="hey there!"){
    console.log(message);  
}
displayMessage("hey there i am a proud pw student!")
displayMessage()
// passing a numerical default value to the parameter for the case where you do not pass the value at the time of function call
function square(x=5){
    console.log( x*x);
}
square(4)
square()

// passing two arguments to the function having two parameters
function sum1(x,y){
    sum=x+y
    return sum
}
let result= sum1(23,45)
console.log(result);

// passing only one value to the argument where parameter has two variables defined
function sum2(x,y=4){
    sum=x+y
    return sum
}
let result2= sum2(23)
console.log(result2);

// functions as arrays as parameter
function arrayfunc([num1, num2]){
    console.log(num1+num2);
}
arrayfunc([2,4])

// array as parameter having two val but array having 4 
function arrayfunc2([num1, num2]){
    console.log(num1+num2);
}
arrayfunc2([2,4,5,6])

// function with unlimited parameters
function unlimitedpara(){
    let sum=0
    for( let i=0; i<arguments.length ;i++)
        sum=sum+arguments[i]
console.log("unlimited number sum is ",sum);
}
unlimitedpara(3,2,1,4,5)

// arrow function with one return value and one parameter
const square1 = (x) => x*x
let s=square1 (5)
console.log("arrow function giving square of 5 is", s);

// arrow function with two parameter and single return value
const sum3 = (x,y) => x+y
let sm1= sum3 (5,4)
console.log("arrow function giving sum of 5 and 4 is", sm1);

//arraw function having mutiple lines in the function
const multiple_line_function=(x) => {
    console.log(x)
    x=x+" hehe bleh" //concat of string
    console.log(x); 
} 
multiple_line_function("sanjana")

// returning an object from an arrow funtion
const returnArgs = (...args) => ({ args });
console.log(returnArgs(1, 2, 3, "hello"));

// using args in arrow function
const returnArgs1 = (...args) => { 
    return args 
}
console.log(returnArgs1(1, 2, 3, "hello"));


// anonymous function
let x= function(){
    console.log("hey hie wassup")
}
x()

// anonymous arrow function
let y= () => {
    console.log("anonymous arrow func")
}
y()

// immediately invoked func exp arrow
;(()=> { console.log("immediately invoked func exp using arrow function");
})()

// immediately invoked func exp
;( function( ) {
    console.log("immediately invoked func exp using normal function");
})()

// iife having parameter
;(function(x){
    console.log("sum of x+x= ",2*x);
})(4)

// why semicolon
// If anything is written just above the first IIFE (like another function, variable, console.log, etc.) without a semicolon, JavaScript might wrongly think you're trying to "call" the previous line.

function namedfunc(){
    console.log("nameddd function")
}
namedfunc()

















