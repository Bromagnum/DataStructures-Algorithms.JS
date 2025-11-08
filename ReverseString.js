// Hello => olleH , Apple => elppA

//1) convert string to array (split method)
//2) reverse the array (reverse method)
//3) convert array back to string (join method)

// const reverseString = (str) => str.split("").reverse().join(";");

// console.log(reverseString("hello"));

//Palindromes => reverse ile orjinali aynı olan kelimeler
// tekrar parametreye eşitliyip doğruluğunu kontrol ediyoruz
// const palindromes = (str) => str.split("").reverse().join("") === str;

// console.log(palindromes("ana"));

// Int Reversal

// 1)Convert number to string (toString mothod)
// 2)Convert string to array (split method)
// 3)Reverse the string (reverse method)
// 4)Convert array back to string (join method)
// 5)Convert string to number (parseInt method)
// 6)Return th number

// const intReversal = (num) => {
//   const reversed = num.toString().split("").reverse().join("");

//   return parseInt(reversed) * Math.sign(num);
// };

// console.log(intReversal(-12333));
