let score = 100; // number
let scoreString = "100ok"; // string
let scoreBigInt = 100n; // bigint
let isLoggedIn = false; // boolean
let isLoggedInString = "false"; // string

// console.log(typeof score);  
// console.log(typeof scoreString);
// console.log(typeof scoreBigInt);
// console.log(typeof isLoggedIn);
// console.log(typeof isLoggedInString);

let stringToNumber = Number(scoreString); // convert string to number
// console.log(stringToNumber);
// console.log(typeof stringToNumber);

let numberToString = String(score); // convert number to string
// console.log(numberToString);
// console.log(typeof numberToString);

let stringToBoolean = Boolean(isLoggedInString); // convert string to boolean
// console.log(stringToBoolean);
// console.log(typeof stringToBoolean);


let booleanToString = String(isLoggedIn); // convert boolean to string
// console.log(booleanToString);
// console.log(typeof booleanToString);

let numberToBoolean = Boolean(score); // convert number to boolean
// console.log(numberToBoolean);
// console.log(typeof numberToBoolean);

let boolToNum = Number(isLoggedIn); // convert boolean to number
// console.log(boolToNum);
// console.log(typeof boolToNum);

let strToBol = Boolean(scoreString); // convert string to boolean
// console.log(strToBol);
// console.log(typeof strToBol);

let okNull = null; // null
let nullToNum = Number(okNull); // convert null to number
// console.log(nullToNum);
// console.log(typeof nullToNum);

let okNan = undefined; // undefined
let undefinedToNum = Number(okNan); // convert undefined to number
// console.log(undefinedToNum);
// console.log(typeof undefinedToNum);



// some nootes on conversion operator:

// 1 => true pe 1 show krta hai; 0 => false pe 0 show krta hai
// "" => false empty string ko false show krta hai
// "hitesh" => true string me koi bhi value ho to true show krta hai


// next video 

// ===================== Operations =====================

let stringFirst = "100" + 20 + 30; // string first hai to sabhi values ko string me treat kiya jayega
// console.log(stringFirst); // output => 1002030

let stringLast = 20 + 30 + " " + "100"; // string last hai to pehel wali values ka conversion ho jayega
// console.log(stringLast); // output => 50100

// console.log(+true); // output => 1 becuse isme humne + se increment kiya hai so that is why it showing 1. and true is 1 so +true = 1

// console.log(+"true"); // output => NaN because "true" is not a valid number


let num1, num2, num3;
num1 = num2 = num3 = 100 + 100; // we can assign multiple variables in one line like this. it will assign 200 to all three variables but this is not preferred and is considered bad practice.

// prefix and postfix increment and decrement operators:



// so js me agar string first hai to sabi values ko string me treat kiya jayega 
// and agar string last hai to uske pehel vali values ka conversion ho jayega 


let x = 3;
const y = x++; // yaha pe humne postfix increment operator use kiya hai to pehel y me x ki value assign hogi and then x ki value increment hogi. so y ki value 3 ho gayi and x ki value 4

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a; // yaha pe humne prefix increment operator use kiya hai to pehel a ki value ko increment kiya jayega and then b me assign kiya jayega. so a ki value 4 ho gayi and b me bhi 4

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"
