// Array DS

// class MyArray {
//   constructor() {
//     this.length = 0;
//     this.data = {};
//   }

//   push(item) {
//     this.data[this.length] = item;
//     this.length++;
//     return this.length;
//   }

//   get(index) {
//     return this.data[index];
//   }
//   pop() {
//     const lastItem = this.data[this.length - 1];
//     delete this.data[this.length - 1];
//     this.length--;
//     return lastItem;
//   }
//   shift() {
//     const firstItem = this.data[0];

//     //re index
//     for (let i = 0; i < this.length; i++) {
//       this.data[i] = this.data[i + 1];
//     }
//     delete this.data[this.length - 1];
//     this.length--;
//     return firstItem;
//   }

//   deleteByIndex(index) {
//     const deletedItem = this.data[index];
//     for (let i = index; i < this.length - 1; i++) {
//       this.data[i] = this.data[i + 1];
//     }
//     delete this.data[this.length - 1];
//     this.length--;
//     return deletedItem;
//   }
// }

// const mynewArray = new MyArray();
// console.log(mynewArray.push("Elma"));
// mynewArray.push("Dalga");
// mynewArray.push("Kürek");
// mynewArray.push("Fıkıh");
// // mynewArray.pop();

// console.log(mynewArray);
// // console.log(mynewArray.shift());
// console.log(mynewArray.deleteByIndex(3));
// console.log(mynewArray);
