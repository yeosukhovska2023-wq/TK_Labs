console.log(a); // undefined
var a = 10;
try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization at main.js:4:17
    let b = 20;
} catch (error) {
    console.error(error);
}
try {
    console.log(c); // main.js:13 ReferenceError: Cannot access 'c' before initialization
    const c = 30;
} catch (error) {
    console.error(error);
}
function testScope() {
if (true) {
var x = 5;
let y = 10;
const z = 15;
}
console.log(x); // 5
console.log(y); // Uncaught ReferenceError: y is not defined
console.log(z); // Uncaught ReferenceError: z is not defined
}
testScope();
console.log(5 + "5"); // 55
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

const person = {
name: "John",
age: 30
};
person.age = 31;
person.city = "New York";
   
console.log(person); // ?
person = { name: "Alice", age: 25 }; // ?
person.age = 32;
console.log(person);

