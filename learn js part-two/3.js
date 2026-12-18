// ARRAYDESTRUCTION array
let array=[2,3,4,6,3]
console.log(array);
console.log(typeof array)

const onearray=[1,2,3,4,5]
const twoarray=[5,6,7,8,9]
const threearray = onearray.concat(twoarray)//add 1 and 2 array
console.log(threearray);
const threearray2 = [onearray,twoarray] 
console.log(threearray2)

// spread 
const threearray3=[...onearray,...twoarray]
console.log("threearray3",threearray3);


function testOne(){
    console.log(arguments)
}
testOne(1,2,3,4)
testOne([1,3,4,6,5])

function testone(){
    console.log(typeof arguments)
}
testone(1,2,3,4)

// put all the arguments passed in the function as array
console.log("arguments to array using Array.from()");
 
function arrayofargs(){
    console.log(Array.from(arguments))
    let args=Array.from(arguments)
    let finalarr=args.map(e=>e)
    console.log(finalarr)
}
arrayofargs(1,2,3)


// rest
function arrayofargs(...args){
    console.log(typeof args);
    
    let finalarr=args.map(e=>e)
    console.log(finalarr)
}
console.log("rest");
arrayofargs(1,2,3)
arrayofargs([1,2,3,4,5,6,7,8])

// SET AND MAPS
let emptyset= new Set()
console.log(emptyset.size)

let myarray1= [1,2,3,4]
let newset1= new Set(myarray1)
console.log(newset1);

let myarray2= [1,2,3,4,4,3,2]
let newset2= new Set(myarray2)
console.log(newset2);//no repetetion of elements in set

let myarray3= [1,2,3,4,5,3,2]
let newset3= new Set([...myarray3])
console.log(newset3)

console.log(newset3.has(4))

newset3.add(45)
console.log(newset3);

newset3.delete(45)
console.log(newset3);

newset3.clear()
console.log(newset3);

console.log(newset3.has(90))

// set difference
function setdifference(setA,setB){
    return new Set([...setA].filter(el=> ! setB.has(el)))
}

// MAP
let map =new Map()
console.log(map.size);

array=[
    [1,"saanjh"],
    [2,"sanjana"]
]

array.map((arrayitem)=>map.set(arrayitem[0],arrayitem[1]))
console.log(map);

// **TRY AND CATCH**

try{
    let x=undefined
    console.log(x[0]);
    
}catch(err){
    console.log("error handling in catch",err);
    
}finally{
    console.log("finally gets executed always");
    
}

try{
    console.log("hello")
    // console.log(a)
    console.log("end");
}catch(err){
    console.log("handled",err);
}finally{
    console.log("finally");
    
}


// CLASS AND OBJECT 

// SYNTAX
class product{
    // properties, variables, data members
    name;
    price;
    
    // behaviour, using fns called member functions
    display(){
        console.log("displaying current product");
    }
}
// object creation
const p= new product() //new creates new empty obj
// constructor runs automatically when a new object is created using new keyword
console.log(p);
p.display();

console.log("-----------------");

// CONSTRUCTOR METHOD
class product2{
    constructor(n,p,r){ 
        this.name=n,//this refres to calling context, the object that is being created 
        this.price=p;
        this.ratings=r;
        // return 10;//does not return primitive values
        // return this; //returns the object created(default behaviour)
        // return {}; //returning an empty object, classes return non primiive values, usualyy not preferred

    }

    // behaviour using functions
    display(){
        console.log("this refers to  product",this);
        console.log("values can be accessed of this current object example val of price: ", this.price);
    }
}
const pen=new product2 ("pen", 10, 4.5); //new creates an empty object which is being referred as the calling context when the constructor is called
// new calls the constructor method
// pen is the object created from the class product2
console.log(pen);
pen.display();


console.log("-----------------");
// FUNCTION CONSTRUCTOR SYNTAX
function product3(n,p,r){
    this.name=n;
    this.price=p;
    this.ratings=r;
}   
// object
const pencil=new product3("pencil", 5, 4.0); //new keyword creates an object using function
console.log(pencil);



console.log("-----------------");
// function expression syntax
const product4=function(n,p,r){
    this.name=n;
    this.price=p;
    this.ratings=r;
}
// object
const eraser=new product4("eraser", 2, 4.2); 
console.log(eraser); 


// function expression syntax with arrow function (not valid)

// const product5=(n,p,r)=>{
//     this.name=n;
//     this.price=p;
//     this.ratings=r;
// }
// // object
// const sharpener=new product5("sharpener", 1, 4.8); 
// //this will not work as arrow functions do not have their own this context
// //the theory of this keyword pointing to calling context is not appllicable to arrow functions

console.log("-----------------");

let obj={
    x:10,
    y:20,
    function(){
        console.log(this.x); //this refers to the object obj
    }
    // this is a method of the object obj

}



console.log("-----------------");
// CLASS METHOD AND PROPERTIES

class productnew{
    
    #ratings; // private data member, not accessible outside the class
    constructor(n,p,r){
        this.name=n;
        this.price=p;
        this.#ratings=r;
    }
 

    display(){
        console.log("displaying current product ratings: ", this.#ratings);
    }
    //static method
    static displaystatic(obj){
        console.log("private data member that is ratings is unaccessible outside the class");
    }

get getratings() {
    console.log(this.#ratings)
}
set setratings(r){
    if (r<0) return;
    this.#ratings=r;
}


}
const notebook= new productnew("notebook", 50, 4.8);
console.log(notebook); 
notebook.display()//obj name in instance fn
productnew.displaystatic(notebook)//class name in static fn

// notebook.setratings(5); // setter to set the ratings
// notebook.getratings(); // getter to get the ratings

// getter and setter

notebook.setratings=5; // setter to set the ratings
notebook.getratings; // getter to get the ratings


// complex numbers
class complexnumber{
    #real
    #imag
    constructor(r, i){
        this.#real=r;
        this.#imag=i;
    }
    display(){
        console.log(this.#real,"+i", this.#imag);
    }
    get real(){
        return this.#real;
    }
    get imag(){
        return this.#imag;
    }
    add(c){
        this.#real+=c.real;
        this.#imag+=c.imag;
    }

}
const c1=new complexnumber(2,3);
const c2=new complexnumber(4,5);

c1.display()
c2.display();
c1.add(c2);
c1.display(); // should display 6 + i 8

// PROTOTYPE

// Prototypes are a way to add properties and methods to existing objects in JavaScript.
// They allow you to extend the functionality of built-in objects like Array, String, etc.
// They are also used for inheritance in JavaScript.

let myheros=["thor","spidey"]
let dcheros=["batman","superman"]

let heropower={
    thor:"hammer",
    spidey:"web",
    get spidermanpower(){
        console.log("spidey power is: ", this.spidey);
    }
}
Object.prototype.hitesh=function(){
    console.log("hitesh is a good teacher");
}

myheros.hitesh();
heropower.hitesh();

Array.prototype.heyHitesh = function(){
    console.log("hey hitesh");
}
console.log(myheros.heyHitesh());
// console.log(heropower.heyHitesh());

//inheritance
const user={
    name:"top name",
    email:"top@gmail.com", 
}
const teacher={
    makevideos: true,
}
const studentsupport={
    isavailable: true,
}
const teachingassistance={
    makeassignments: "pwassignment",
    fulltime: true,
    __proto__:studentsupport//inheritence
}
console.log(teachingassistance.isavailable); // true, inherited from studentsupport

teacher.__proto__=user;

Object.setPrototypeOf(teachingassistance, teacher); 

String.prototype.truelength = function(){
    console.log("true length of string is: ", this.trim().length);
}

"hitesh               ".truelength(); 
"anurag     ".truelength();


//CLOSURE
let score=4;
function one(){
    let score=0;
    console.log(score)
}

function two(){
    let score=10;
    console.log(score);
}

one();
console.log(score); // This will throw an error because score is not defined in this scope
two();

function three(){
    console.log(score);
}
three();

function outerfunc(){
    let outervar="i am at scope level 1"
    function innerfunc(){
        let innervar="i am at scope level 2"
        console.log(outervar);
    }
    //console.log(innervar);// This will throw an error because innervar is not defined in this scope inner func can access outervar but outerfunc cannot access innervar//lexical scoping
    innerfunc();
}
outerfunc();

const globalvalue=0
function funct(){
    const val1=1;
    console.log(globalvalue);
    console.log(val1);
    function innerfunc(){
        const val2=2;
        console.log(val1);
        console.log(globalvalue);
        console.log(val2);
        function innermostfunc(){
            const val3=3;
            console.log(val1);
            console.log(globalvalue);
            console.log(val2);
            console.log(val3);
        }
        innermostfunc();
    }
    innerfunc();
}
funct();

//closure
function superfunc(){
    let outervar="i am at outer";
    function innerfunc(){
        console.log(outervar);   
    }
    innerfunc()
}
superfunc(); // This will log "i am at outer" because innerfunc has access to outervar due to closure

const errormessage="file not found"
setTimeout(function callback(){
    console.log(errormessage);
},2000)

let viewcont=0;
const items=[1,3,5,6,8,9]
items.forEach(function(num){
    viewcont++
    console.log(num)
})

console.log("page count", viewcont);

//CALLBACK
function h(x,fn){
    console.log(x*x);
    fn(x*x)
}
function fn(){
    console.log("this is a callback function");
}
h(5,fn);
//h=> higher order fn
//fn=> callback fn

function exec(n){
    console.log("squared value is: ",n);
}
h(10,exec); // Passing exec as a callback function to h

// setTimeout
setTimeout(function f(){
    console.log("This is a delayed message");
},3000)
console.log("end");




//execution context
console.log("start");
setTimeout(function f(){
    console.log("message one ");
},100)
setTimeout(function f(){
    console.log("message two");
},0)
console.log("end");
for(let i=0;i<1000000000;i++){
}

let i=1;
while(i<3){
    console.log("looping");
    i++;
}


//PROMISES

// function createpromise(){
//     return new Promise (function exec(resolve, reject) {
//         setTimeout(function f(value) {
//            console.log("timer done");
//            resolve ("sanjana")
//         }, 3000);
//     })
// }
// console.log("start");
// let x=createpromise();
// x.then(function(value) {
//     console.log("promise done");
// })
// console.log("end");
// for (let i = 0; i < 1000000000; i++) {
// }


function createpromise(){
    return new Promise (function exec(resolve, reject) {
        setTimeout(function f(value) {
           console.log("timer done");
           reject ("sanjana")
        }, 3000);
    })
}
console.log("start");

let x=createpromise();
x.then(function(value) {
    console.log("promise done",value);
})
.catch(function g(value){
    console.log("promise failed", value);
})
.finally(function h(value) {
    console.log("promise finally", value);
});


console.log("end");
for (let i = 0; i < 1000000000; i++) {
}