const name = "harshWebdev ";
const age = 24;

// console.log(name + age);


// string interpolation -- ye ek technique hai jisme hum string ke andar variable ki value ko insert karte hai. iske liye hum backtick (`) ka use karte hai. aur variable ki value ko insert karne ke liye ${} ka use karte hai. isme hum kafi chize on the go bhi kar sakte hain like '${name.trim().toUpperCase()}' . example is below:


// console.log(`my name is ${name.trim().toUpperCase()} and my age is ${age}`)

let str = 5
let str2 = "5"

// console.log(typeof str + " " + typeof str2) // number string


const gName = new String("harshWebdev"); // hum string ko "new" keywoard ke sath bhi diclare kar sakte hai like this then vo object me convert ho jata hai. aur ye ek object ban jata hai. aur ye ek non-primitive datatype hai. aur iska type "object" hota hai. aur ye ek reference type hai. aur iska reference stack memory me store hota hai. aur iska value heap memory me store hota hai. We get prototypes in this 
// console.log(`typeof gName: ${typeof gName}`) // object
// console.log(`gName.__proto__: ${gName.__proto__}`) // ye sare proto types hum browser ke console.log me check kar sate hai - and ye sare functions ya methods hai jinko hum use kar sakte hai

// console.log(gName.toUpperCase()) // HARSHWEBDEV and iss se original value change nahi hui hai.

// console.log(gName.charAt(4)) // iss se is 4 index vala character milta hai.

// console.log(gName.indexOf("h")) // iss se h character ka index milta hai. aur agar vo character string me nahi hai to -1 return karta hai.

const newStr = gName.substring(0, 4) // iss se string ke andar se substring milta hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new string return karta hai.
console.log(`newStr: ${newStr}`) // hars

const newStr2 = gName.slice(0, 6) // iss se string ke andar se substring milta hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new string return karta hai. isme hum - negative index bhi use kar sakte hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new string return karta hai.
console.log(`newStr2: ${newStr2}`) // hars

const newStr3 = "        harah         "
console.log(`newStr3 no trim(): ${newStr3}`)
console.log(`newStr3 using trim(): ${newStr3.trim()}`) // iss se string ke andar se whitespace remove hota hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new string return karta hai.

const url = "https://hitesh.com/hitesh%20choudhary" 

console.log(url.replace('%20', '-')) // we can use this method to rplace somethign from the url as well

console.log(url.includes('sundar'))

const newStr4 = "harshWebdev"
console.log(`newStr4 using replace(): ${newStr4.replace("harsh", "hitesh")}`) // iss se string ke andar se substring replace hota hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new string return karta hai.

const newStr5 = "harshWebdev"
console.log(newStr5.includes("harsh")) // iss se hummcheck krte hai ki string ke said word hai ya nahi and ye true and false return karta hai.

const newStr6 = "harsh-Web-dev"
console.log(newStr6.split("-")) // iss se ye strig ko humare diye gae separator ke hisab se split kar deta hai and unn sari strings ko ek new array me return karta hai. aur ye original string ko change nahi karta hai. aur ye hamesha ek new array return karta hai.



// practicing with opencode as my teacher giving me task to do.

/*
Point 2 — Right idea, but the comma is playing a trick on you

You're right that + concatenates. But console.log("Hello, ", name) did not concatenate — it only looked the same. Here's the difference:

- console.log(a, b) hands the console two separate things. The console is polite and puts a space between them when showing them to you.
- "Hello, " + name actually builds one new string first, and then hands that single string over.

Think of it like a shop: with +, the cashier tapes the two receipts together into one. With a comma, they hand you two receipts and you just happen to see them side by side.

That's why the difference shows up the moment you try to store the result:
*/

let firstName = 'Ada';
// console.log("Hello, " + firstName); // works — one string
// console.log("Hello, " , firstName); // breaks — you can't store two things in one label

let fName = "Harsh";
let lName = "Webdev";


// length iske sath hu "()" [it is a property] nahi lagate hai. kyuki ye ek property hai. aur ye hamesha string ke last index + 1 return karta hai. jaise ki agar string ke andar 12 character hai to ye 13 return karega. aur agar string ke andar 0 character hai to ye 0 return karega.
let fullName = fName + " " + lName;
// console.log(fullName.length); // Harsh Webdev

// console.log(fullName[2])
// console.log(fullName[fullName.length - 1])
// console.log(fullName[12]) // undefined -- cause isme just 12 index tak hi hai. aur humne 13 index ko access karne ki kosis ki. so undefined aaya.
// console.log(fullName[-1]) // undefined -- cause isme just 12 index tak hi hai. aur humne -1 index ko access karne ki kosis ki. so undefined aaya.

// methods of string -- string ke andar kuch methods hote hai jisse hum string ke andar kuch operations kar sakte hai. jaise ki trim(), toUpperCase(), toLowerCase(), slice(), substring(), substr(), replace(), includes(), indexOf(), lastIndexOf(), charAt(), charCodeAt(), split(), join() etc.

/*
Notice the difference:

- .length — no parentheses → a fact you read (like checking the label on a jar)
- .toUpperCase() — parentheses → an action you run (like pressing a button on a machine)
*/

let hname = "harsh";
// console.log(hname.toUpperCase()); 
// console.log(hname);

let loud = hname.toUpperCase();
// .toUpperCase() is primitive type ka method hai. aur ye hamesha ek new string return karta hai. aur ye original string ko change nahi karta hai. isliye agar humne loud variable me hname.toUpperCase() ki value assign ki hai to loud variable me hamesha capital letter me value milegi. aur hname variable me hamesha small letter me value milegi. isliye agar humne loud variable ki value ko change kar diya to hname variable ki value pe koi effect nahi padega.
// console.log(loud);

console.log(`${fName} ${lName}`); 
console.log(`Hello, ${fName} ${lName}!`); 
console.log(`Hello, ${fName} ${lName}!`.length); 
console.log(`Length: ${fullName.length}`); 
