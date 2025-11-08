// 1) singly LinkedList
// 2) doubly LinkedList
// 3) reverse LinkedList

//Linked List => linear data structure where elements,called nodes,are not stored contiguosly in memory. Instead,each node contains data and a reference, or link, to next node in the sequence
//value === data

// First node called Head , last node called tail
//node

class Node {
  constructor(value) {
    this.head = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(value) {
    this.head = new Node(value);
    this.tail = this.head;
    this.length = 1;
  }

  push(value) {
    let newNode = new Node(value);
    this.tail = newNode;
    this.length++;
  }
}

const myLinkedList = new LinkedList(1);

console.log(myLinkedList);
