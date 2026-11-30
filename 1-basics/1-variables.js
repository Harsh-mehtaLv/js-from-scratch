const accountId = 123456;
let accountEmail = "harsh@example.com"; 
var accountPassword = "12345@"; // do not use var because of  functional and block scope.
accountCity = "Jalandhar"; // you cab add a variable without declaring it but it is not a good practice. It will be added to the global scope.

let accountState; // This variable is declared but not initialized. It will have the value undefined.

// accountId = 654321; // This line will throw an error because accountId is a constant and cannot be reassigned.

accountEmail = "newemail@example.com";
accountPassword = "newpassword@";
accountCity = "New City";

console.log(accountId);
console.log(accountEmail);
console.log(accountPassword);
console.log(accountCity);

console.table({ accountId, accountEmail, accountPassword, accountCity, accountState });
