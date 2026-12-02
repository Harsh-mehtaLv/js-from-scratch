"use strict"; // isko add krne pe is file ka sara code JS ke new version ke tarha treat kara jayega -- means treat all the code of this file as new JS version

// alert(3+3); // alert is not defined in node js so it will throw an error. It is used in browser to show a popup message -- use it in browser to see result.

console.log(3 
    + 3); // maintain code redability by using proper indentation and spacing. although iska output 6 hoga but adding codelike this half in next line is not good practice.

// 2 documentations -- mdn and tc39.es for JS documentation. mdn is more user friendly and tc39 is more technical and advanced.

let name = "harsh"; // string
let age = 20; // number
let isLoggedIn = false; // boolean

console.log(typeof name); 

// number => 2 to power 53
// bigint => we use this when we store a very large number which is greater than 2 to power 53. It is denoted by n at the end of the number. Example: 1234567890123456789012345678901234567890n
// string => ""
// boolean => true/false
// null => standalone value
// undefined => 
// symbol => unique


// object

console.log(typeof undefined); // it means ki humne khud isko yaha pe koi value na deke khali rakha hai iski value baad me add hogi ya ho sakti hai. it's datatype is undefined
console.log(typeof null); // it means ki humne khud isko yaha pe koi value na deke khali rakha hai and is a standalone value. it's datatype is object.



// null and undefined are two different things. null is an assignment value that represents no value and undefined means a variable has been declared but has not yet been assigned a value.
