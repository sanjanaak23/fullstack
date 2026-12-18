// regular expression or regex
console.log("regular expression or regex");
let pattern ="sjna"
let regexone =new RegExp(pattern)


let flag ='gi'
let regextwo = new RegExp(pattern,flag)

let regexthree= /pw/gi

const strtocheck="Pw sanjana pw iss student sanjana hei her dream is sanjana"

// ask regex
const result= regexthree.test(strtocheck)
console.log(result);

// match
// ask str
const anotherresult=strtocheck.match(regexthree)
console.log(anotherresult);

// replace
const onemoreresult= strtocheck.replace(regexthree,'p--w')
console.log(onemoreresult);

// usecase
const weburl="https://pwskills.com/sanjana%30kumari"
const newurl=weburl.replace(/%20/,'-')
console.log(newurl);
const newurl2=weburl.replace(/%\d0/,'-')
console.log(newurl2);
