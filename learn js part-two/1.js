let array =[12,35,5]
array.forEach(function (element,index,array){
    console.log(index,element,array)
})
array.forEach( (element,index,array) =>{
    console.log("using arrow function: ",index,element,array)      
})

heh=["bhaha","hehe","ehehehe","lmao"]
heh.forEach((el,index, heros) => {
    console.log(el.toUpperCase())
    
} )

heh.map((el,index,array)=>{
    console.log("map: ", el,index,heh)
})

heh.map((el)=>{
    console.log(el.toUpperCase());
})

console.log(heh)
const laughwithe = heh.filter((el)=>{
    console.log(el.endsWith("e"));
    return el.endsWith("e")
})
console.log(laughwithe);

// reduce
// shopping cart
cart=[20,45,67,800]
const sumofcart= cart.reduce((prev,curr)=> prev+curr ,0)
console.log(sumofcart);

// every
// game score
gamescore=[200,300,310,321,546]
//check if values are numbers
const gamescorecheck= gamescore.every((el)=> typeof el ==="number")
console.log("check:", gamescorecheck);

// find
// find score above two hundred
const abovetwohundred=gamescore.find((el)=> el>200)
console.log(abovetwohundred);


// ➕ reduce()
// Reduces an array to a single value by accumulating results.

// ✅ Example:
// js
// Copy code
// const cart = [20, 45, 67, 800];

// const sumofcart = cart.reduce((prev, curr) => prev + curr, 0);
// console.log(sumofcart); // 932
// ✅ every()
// Returns true if all elements pass the given condition.

// Great for validation checks.

// ✅ Example:
// js
// Copy code
// const gamescore = [200, 300, 310, 321, 546];

// const gamescorecheck = gamescore.every((el) => typeof el === "number");
// console.log("check:", gamescorecheck); // true
// 🔍 find()
// Returns the first element that satisfies the condition.

// ✅ Example:
// js
// Copy code
// const abovetwohundred = gamescore.find((el) => el > 200);
// console.log(abovetwohundred); //