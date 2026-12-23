// primitive datatpes
//  7 types : String, Number, Boolearn, null(it means ek dumm khali), undefined, Symbol, BigInt

// primitive type call by value hota hai. iska matlab ye hai ki jab hum primitive type ka variable ko dusre variable me assign karte ya copy karte hai to uska ek copy create hota hai. aur dono variable alag alag memory location pe store hote hai. isliye agar hum ek variable ki value ko change karte hai to dusre variable ki value pe koi effect nahi padta.

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);
console.log(typeof anotherId);

// const bigNumber = 3456543576654356754n



// non-primitive datatypes -- inko reference datatypes bhi kaha jata hai
// Array, Objects, Functions

// ye vo values hai jinka humko ek reference milta hai. iska matlab ye hai ki jab hum non-primitive type ka variable ko dusre variable me assign karte ya copy karte hai to uska ek reference create hota hai. aur dono variable same memory location pe store hote hai. isliye agar hum ek variable ki value ko change karte hai to dusre variable ki value pe bhi effect padta hai.

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3

// all non-primitive types ka retuen function hi aata hai iske return ko hum object function kehte hai.              





// is js dynamic  or static type language hai?
// js is a dynamic type language. iska matlab ye hai ki hum variable ko declare karte waqt uska datatype specify nahi karte hai. aur hum variable ki value ko change karte waqt uska datatype bhi change kar sakte hai. for example, agar humne ek variable ko number type ka value assign kiya hai to usko string type ka value bhi assign kar sakte hai. aur ye sab kuch runtime pe hota hai. isliye js ko dynamic type language kaha jata hai.


// +++++++++++++++++++++ how does memory works in js? +++++++++++++++++++++

// ===================== stack and heap memory =====================

// stack memoey primitive me use hoti hai. aur heap memory non-primitive me use hoti hai. stack memory me primitive type ki value store hoti hai. aur heap memory me non-primitive type ki value store hoti hai. 


// sack memory me -- humne jo bhi variable diclare kiya hai uski ek copy milti hai. aur ye copy ek alag memory location pe store hoti hai. isliye agar hum ek variable ki value ko change karte hai to dusre variable ki value pe koi effect nahi padta.
let myXname = "harshWebdev"
let myYname = myXname
myYname = "harshWebdev2"
console.log(myXname);
console.log(myYname);

// heap memory me -- humne jo bhi variable diclare kiya hai uski ek reference milti hai. aur ye reference same memory location pe store hoti hai. isliye agar hum ek variable ki value ko change karte hai to dusre (original reference) variable ki value pe bhi effect padta hai and vo bhi chnage hoti hai.

let myXobj = {
    name: "harshWebdev",
    age: 22,
}

let myYobj = myXobj
myYobj.age = 23
console.log(myXobj);
console.log(myYobj);



/*
stack me hame hamesha copy hi milta hai jiss se humara change original variable pe effect nahi dalta hai and heap me hamesha same value ka reference milta hai jiss se original variable ki value bhi change hoti hai.
*/
