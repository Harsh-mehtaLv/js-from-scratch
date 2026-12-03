// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);


// console.log("2" > 1);
// console.log("02" > 1);

// console.log(null > 0); // (1)
// console.log(null == 0); // (2)
// console.log(null >= 0); // (3)  ----- we should avoid using this type of conversion because it can lead to unexpected results. Instead, we should use strict equality checks (===) and explicit type conversions when necessary.


// The reason is that an equality check == and comparisons > < >= <= work differently.
// (2) Comparisons == convert null to a number, treating it as 0, that is why it returns false.
// That's why (3) null >= 0 is true and (1) null > 0 is false.

// console.log(undefined == 0);
// console.log(undefined === 0); 
// console.log(undefined < 0);
// console.log(undefined > 0);  ----- we should avoid using this type of conversion because it can lead to unexpected results. Instead, we should use strict equality checks (===) and explicit type conversions when necessary.

// comparison check and equality check b are different. In comparison check, undefined is converted to NaN and any comparison with NaN returns false. In equality check, undefined is not converted to anything and it returns false when compared with any other value except null.

// === // this is strict equality check. It checks for both value and datatype. so it will return false because undefined is not equal to 0 in terms of value and datatype.


/* we avoild this type of conversion it is not recommended and is considered a bad practice:

console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);

*/