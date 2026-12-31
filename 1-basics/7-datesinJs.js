let myDate = new Date(); // we can convert any of these methods into string by toString

// console.log(typeof myDate); // date ek object hota hai in js

// toDateString, toISOString, toJSON, toLocalDateString, toLocalString
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());

// let myOwnDate = new Date(2023, 0, 23) // yaah pe 2026 is year 0 is month and 23 is date -- single  digit me month 0 se start hota hai and double digit me where u want date in yy-mm-dd format month 01 se start hota hai

// let myOwnDate = new Date(2023, 0, 23, 5, 3) // yaah pe 2026 is year 0 is month and 23 is date
// let myOwnDate = new Date("2023-01-14")
let myOwnDate = new Date("2026-09-26");
// console.log(myOwnDate.toLocaleDateString());

// timestamp in js jo quiz and poles me use kar sakte hai i kisne kiss tme pe poll complete kiya and kisne sabse jaldi kiya

// so polls banate time hume time ko compare krna hota hai then we can do this: because ye date ek object hai to hum uski .getTime() se time le akte hai and then we an compare both times -- comparison hamesha milisecond me krna chahiye

let timeStamp = Date.now();
// console.log(timeStamp);
// console.log(myOwnDate.getTime());

console.log(Math.floor(Date.now() / 1000));
// isko hum 1000 se devide kar dete hai to get it in seconds

let newDate = new Date();
console.log(newDate.getDate());
console.log(newDate.getDay()); // it starts from 0
console.log(newDate.getHours());
console.log(newDate.getMonth() + 1); // by default it starts from 0. so we added +1 taki end user ko hamesha 1 to 12 months dikhe

console.log(
  `${newDate.getDay()} and time h:${newDate.getHours()} m:${newDate.getMinutes()} and s:${newDate.getMinutes()}`,
);

console.log(newDate.toLocaleString('default', {dateStyle:"long"}));
// console.log(
//   newDate.toLocaleString("default", {
//     weekday: "long",
//     dateStyle: "long",
//   }),
// );
