//                OBJECTS!!

// 1. Creating object using object literal
let obj = { id: 2132, name: "sanjana", div: "csd" };
console.log(obj);

// 2. Another object literal example
let obj1 = {
    id: 23,
    key: "value1",
    div: "sanjana"
};
console.log(obj1);

// 3. Creating object using new Object()
let emptyObject = new Object();
emptyObject.id = 21;
emptyObject.class = 2;
emptyObject.name = "new object";
console.log(emptyObject);

// 4. Function constructor (template to create multiple objects)
function empt(i, n, s) {
    this.id = i;
    this.name = n;
    this.salary = s;
}
const e = new empt(103, "saanjhhh", 12000000);
console.log("empt", e);

// 5. Accessing values
console.log(e.id);
console.log(emptyObject.id);
console.log(e.name);
console.log(e['name']);
console.log(e["name"]);

// 6. Updating & Deleting
console.log("empt", e);
console.log("update the name");
e['name'] = "sanjana";
console.log("empt", e);

console.log("update the id");
e.id = "430";
console.log("empt", e);

console.log("delete the id");
delete e.id;
console.log("empt", e);

// 7. Explanation Log
console.log(`We define a normal function.

Inside it, we use the this keyword to assign key–value pairs (properties).

When we call the function using the new keyword:

A new object is automatically created.

The this inside the function now refers to that new object.

The function runs, and assigns the values passed as arguments to this. 

That new object is returned and stored in a variable.`);

// 8. Object utility methods
let ob = {
    id: 101,
    name: "sanjaana",
    age: 21
};

let keys = Object.keys(ob);
console.log(keys, "Object.keys(ob)");

let values = Object.values(ob);
console.log(values);

let entries = Object.entries(ob);
console.log(entries);

// Add new key
ob.insta_handle = "sanjana.k23";
console.log(ob);

// 9. Object.seal() — prevents adding/deleting, but allows updating
Object.seal(ob);
console.log("after seal");
ob.id = 2; //can update
console.log(ob);

ob.addvalAfterSeal = "blocked"; // won't add
console.log(ob);

// 10. Object.freeze() — prevents all changes
console.log("after freeze tried to update val of id from 2 to to 24");
Object.freeze(ob);
ob.id = 24; // will not change
console.log(ob);

// 11. Object.assign — clone + add properties
let newOb = Object.assign(
    { key: "values", key1: "value1" },
    ob
);
console.log(newOb);
