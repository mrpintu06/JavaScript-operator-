let a = 10;
let b = 20;
let c = 25;
let d = 30;

// Logical Operators
console.log(a > b && c > d); // false
console.log(a < b || c > d); // true
console.log(!(a > b)); // true

// Comparison Operators
console.log(a == b); // false
console.log(a != b); // true
console.log(a > b); // false
console.log(a < b); // true
console.log(a >= b); // false
console.log(a <= b); // true

// Arithmetic Operators
console.log(a + b); // 30
console.log(a - b); // -10
console.log(a * b); // 200
console.log(a / b); // 0.5
console.log(a % b); // 10
console.log(a ** 2); // 100

// Assignment Operators
a += 5; // a = a + 5
console.log(a); // 15
b -= 5; // b = b - 5
console.log(b); // 15
c *= 2; // c = c * 2
console.log(c); // 50
d /= 2; // d = d / 2
console.log(d); // 15
a %= 4; // a = a % 4
console.log(a); // 3
b **= 2; // b = b ** 2
console.log(b); // 225

// Ternary Operator
let result = a > b ? "a is greater than b" : "a is not greater than b";
console.log(result); // "a is not greater than b"

// Type Operators
console.log(typeof a); // "number"
console.log(typeof "Hello"); // "string"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object"
console.log(typeof {}); // "object"
console.log(typeof []); // "object"

// Bitwise Operators
console.log(a & b); // 1
console.log(a | b);
console.log(a ^ b); // 0
console.log(~a); // -4
console.log(a << 1); // 6
console.log(a >> 1); // 1
console.log(a >>> 1); // 1

// String Operators
let str1 = "Hello";
let str2 = "World";
console.log(str1 + " " + str2); // "Hello World"
console.log(str1.length); // 5
console.log(str1.toUpperCase()); // "HELLO"
console.log(str1.toLowerCase()); // "hello"
console.log(str1.includes("lo")); // true
console.log(str1.startsWith("He")); // true
console.log(str1.endsWith("lo")); // true

// Type Coercion
console.log("5" + 10); // "510"
console.log("5" - 10); // -5
console.log("5" * 10); // 50
console.log("5" / 10); // 0.5
console.log("5" % 10); // 5
console.log("5" ** 2); // 25

// Nullish Coalescing Operator
let x = null;
let y = x ?? "Default Value";
console.log(y); // "Default Value"
let z = 0;
let w = z ?? "Default Value";
console.log(w); // 0

// Optional Chaining Operator
let obj = {
  name: "John",
    address: {
    city: "New York",
    zip: "10001"
  }
};
console.log(obj?.name); // "John"
console.log(obj?.address?.city); // "New York"
console.log(obj?.address?.country); // undefined
console.log(obj?.phone?.number); // undefined

// Spread Operator
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log(arr2); // [1, 2, 3, 4, 5]
let obj1 = { a: 1, b: 2 };
let obj2 = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }