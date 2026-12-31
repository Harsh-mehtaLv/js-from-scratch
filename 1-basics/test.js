const score = 800
console.log(score);

const balance = new Number(100) // yaha hum "new" method/object ka use krke ye keh sakte ha isko ki hume ye sirf number hi chahiye hamesha
// console.log(balance);

// console.log(balance.toString().length); // iss se hum number ko string me convet kr dete hai and we can use .length as well

// console.log(balance.toFixed(2)); // isme hume 2 num add kara hai iss se ye number ke sath 2 zeros laga dega. this is mostly used in e-commerce websites like here we did it with balance witch was 100 so the output that came was 100.00. isme calculation gst count and all ke baad precison calculation zada ho jati hai so we sue this.

const otherNumber = 123.8966
// console.log(otherNumber.toPrecision(3)); // isme ye first 3 digits ki precise value print karega and "." ke baad ki calue ko round up kar dega. so output 124 aayega. so ye method hamesha number ko string me convert karke return karta hai. so agar humne isko kisi variable me assign kiya to vo variable me string type ki value milegi. and isme hume "." ke pehle jitha hi humber toPrecision(3) me add krna hai like if ur num: is 5000.5 then u add (4) cause 5000 are 4 digits.

const hunds = 5000000;
// console.log(hunds.toLocaleString('en-IN')) // ye hume number ko ache se read krne me help krta hai by adding commans in the number. by default ye us standard me deta hai and if we add 'en-IN' then ye indian standard me commans add krta hai.


// +++++++++ maths +++++++++++++

// console.log(Math); // iske properties brwser ke console.log me ache se dekh sakte hai in detail

// console.log(Math.abs(-4)); // ye abs(absolute) negative values ko positve bana deta hai so it will convert the -4 into 4. that is all it does

// console.log(Math.round(4.3)); // ye kisi bhi decimal ke vale number ko roundup krke show krta hai ---- this will be most used instead of ceil or floor
// console.log(Math.round(4.8)); // ye kisi bhi decimal ke vale number ko roundup krke show krta hai

// console.log(Math.ceil(5.2)); // ye bhi round up hai but ye hamesha bada hi choose karega like here it was 5.2 jiska normal round() me 5 aata iska 6 aa raha hai. it basically means ki zara sa bhi 5 se zada hua to isko 6 kr dena   
// console.log(Math.floor(5.9)); // this is opposite of ceil() isme value chaye 5.9 hi kyu na ho tab bhi ye 5 hi show karega. lowest value

// console.log(Math.min(4,6,9,2));
// console.log(Math.max(6,7,8,9));

console.log(Math.random()); // ye math ka prorotype hum sabse zada use krte hai. -- iski value by default hamesha 0 se 1 ke beech me aati hai 
console.log(Math.random()*10); // * by 10 krne se value me normal 0.7898090 ke baad ka . se exact baad vala digit aa jata hai.
console.log(Math.random()*10 + 1); // we add +1 here so value kabhi bhi 0 na aai like 0.37 and ye hume 1 to 9 ke bech me dega value
console.log((Math.random()*20) + 1); // now yaha pe hume math and *10 ko sath wrap kr diya taki vo hamesha pehle hi exicute ho and then 1 add ho usme. and hume jaha tak value chahiye hum isko uss se multiply krte hai like hhere we did with 20 so value 20 ke beech ma aaegi
console.log(Math.floor(Math.random()*20) + 1); // yaha humne isko floor me wrap kr diya taki iski sabse choti value aae
console.log(Math.ceil(Math.random()*20) + 1); // yaha humne isko ceil me wrap kr diya taki iski sabse badi value aae


// here we want ki hume min-10 and max-20 ke bech me hi value chahiye. so what we did here is ki humne min and max k define kara and then niche use kara
const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min) // yaha humne math.random() ko multiply kr diya with min -(minus) max and + 1(taki 0 aa aye) so iss se max 20 se min 10 minus ho gaya and 10 aaya and humne +min add kiya taki min value 10 se kam na ho. and we wraped it in flor() taki hamesha ek hi humber aaye like 2 or 4 not like 3.8484 or 9.9827

// 