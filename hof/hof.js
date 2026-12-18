// function takes another function as argument
const powertwo=(n)=>{
    return n**2
}

function powercube(powertwo , n) {
    return powertwo(n) *n
}
console.log(powercube(powertwo,3));

// function that returns an entire function
function sayhello(){
    return ()=>{
        console.log("heelo sanjjanaa")
        return 2
    }
}
let value= sayhello()
console.log (value)
console.log(value())

//complex example //access of scope value local variables n amd m in function two
const hof =(n) =>{
    const one =(m) =>{
        const two =(p) =>{
            return m+n+p
        }
        return two
    }
    return one
}

console.log(hof(2)(3)(4)) // call function within function within another function

// use case of hof 
mynums=[1,3,4,5,6]
const sumarray= arr => {
    let total =0
    arr.forEach(function(element){
        total+=element
    })
    return total
}
console.log(sumarray(mynums))

// setinterval and timeout
function onehello(){
    console.log("hello sanjanaaaaaaa");
}
setTimeout(onehello,2000)
// setInterval(onehello, 4000)

