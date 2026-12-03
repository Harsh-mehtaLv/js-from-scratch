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