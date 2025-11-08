// Big O Notation
//Big O, bir algoritmanın çalışmasının ne kadar süreceğini veya ne kadar bellek kullanacağını, işlediği veri miktarı arttıkça anlamamıza yardımcı olur.
//Big O = algoritma büyüdükçe hız ve bellek performansını ölçme yöntemi.

// Time Complexty = Algoritmanın çalışmasının ne kadar süreceği

// Space Complexty = Bir algoritmanın çalışırken ne kadar bellek (RAM) kullandığını ölçmek için kullanılır.

//Algoritma veri işlerken RAM’de ne kadar ekstra yer ayırıyor?

//Girdi büyüdükçe (örneğin n eleman arttıkça) bellek kullanımı nasıl değişiyor?

//O(n), n => linear size of input data

// Example:

// const groceries = ["milk", "eggs", "flour", "cheese", "sugar", "eggplants"];

// const searchForItem = (item) => {
//   for (let i = 0; i < groceries.length; i++) {
//     if (groceries[i] === item) {
//       console.log(`Found: ${item}`);
//     }
//   }

// };
// searchForItem("flour");

//O1 => constant time => exacıtion time is constant regarless of input size

//Example: nerde olduğunu biliyorsan datanın zaman aynı kalır nekadar data input büyük olursa olsun

// const numbers = [1, 2, 3, 4, 5];

// //O(1)
// const getNumber = (arr, num) => arr[num - 1];

// console.log(getNumber(numbers, 5));

//O(n^2) => algrotimanın execution zamanı data input büyüklüğüyle birlikte artar

//Examole:

// //Nested loop: hepsi O(n^2) dir.

// function findPairs(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       console.log(`Pair: ${arr[i]}, ${arr[j]}`);
//     }
//   }

//   //O(n) => eğer O(n^2) ile O(n) i birlikte aynı fcun ta kullanırsa n genede  bu O(n^2) olur .


//   for (let t = 0; t < arr.length; t++) {
//     console.log("----------", t);
//   }
// }

// const numbers = [1, 2, 3, 4, 5];

// findPairs(numbers);

//O(logn) =>Big-O logaritmik zaman) bir algoritmanın, veri miktarı büyüdükçe çok yavaş şekilde daha fazla işlem yaptığı anlamına gelir.

