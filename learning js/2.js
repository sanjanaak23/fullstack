//              ARRAYS!!


// defining array
let a=[1,3,4.5,7,"sanana",false]
console.log(a);
let b=new Array();
console.log(b);
// accessing the values of array
console.log(a[4]);
console.log("first element value: ",a[0]);
console.log("last element value: ",a[a.length-1]);
a[a.length-1]=true; //update the value
console.log(a);

// array methods
let arr=[1,2,3,4,5];
arr.push(6);
console.log("after push 1 value",arr);
arr.push(7,8)
console.log("after psh 2 values: ",arr);
let poppedValue= arr.pop()
console.log("after pop: ",arr);
arr.unshift(9)
console.log("after adding a value at index 0 using unshift: ", arr);
let shiftValue= arr.shift()
console.log("after deleteing a value at index 0 using shift: ", arr);
console.log("popped value is " ,poppedValue, "shifted value is " ,shiftValue)

array=[0,1,2,3,4,5,6,7]
array= array.slice(2,6)
console.log(array)

