import { Node } from "./Node.js";

export class LinkedList {
  constructor(property) {
    this.property = property;
    this.head = null;
    this.length = 0;
  }

  append(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      this.length++;
    } else {
      let currentNode = this.head;
      while (currentNode.nextNode != null) {
        currentNode = currentNode.nextNode;
      }
      currentNode.nextNode = newNode;
      this.length++;
    }
  }

  prepend(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      this.length++;
    } else {
      newNode.nextNode = this.head;
      this.head = newNode;
      this.length++;
    }
  }

  size() {
    return this.length;
  }

  head() {
    return this.head;
  }

  tail() {
    let currentNode = this.head;
    while (currentNode.nextNode != null) {
      currentNode = currentNode.nextNode;
    }
    return currentNode;
  }

  at(index) {
    if (this.head == null) {
      return null;
    } else {
      let currentNode = this.head;
      let count = 1;
      while (count < index && currentNode.nextNode != null) {
        currentNode = currentNode.nextNode;
        count++;
      }
      if (count != index) {
        return null;
      } else {
        return currentNode;
      }
    }
  }

  pop() {
    if (this.head != null) {
      if (this.head.nextNode == null) {
        this.head = null;
      } else {
        let currentNode = this.head;
        while (currentNode.nextNode.nextNode != null) {
          currentNode = currentNode.nextNode;
        }
        currentNode.nextNode = null;
        console.log(this.head);
      }
    } else {
      return null;
    }
  }

  contains(value) {
    if (this.head == null) {
      return null;
    }

    let istrue = false;
    let currentNode = this.head;
    while (currentNode.nextNode != null) {
      if (currentNode.value == value || currentNode.nextNode.value == value) {
        istrue = true;
      }
      currentNode = currentNode.nextNode;
    }

    return istrue;
  }

  find(value) {
    if (this.length == 0) {
      return null;
    }

    let count = 1;

    while (count <= this.length) {
      if (value == count) {
        return count;
      }
      count++;
    }
    return null;
  }

  toString() {
    if (this.head === null) {
      return null;
    }

    let currentNode = this.head;
    let cadena = `( ${currentNode.value} ) -> `;
    while (currentNode.nextNode != null) {
      cadena = cadena + `( ${currentNode.nextNode.value} ) -> `;
      currentNode = currentNode.nextNode;
    }
    cadena = cadena + `null`;

    return cadena;
  }

  insertAt(value, index) {
    let posi = this.find(index);
    if (!posi) {
      return null;
    }

    let currentNode = this.at(index);
    let newNode = new Node(value);
    newNode.nextNode = currentNode;
    currentNode = newNode;
  }

  removeAt(index) {
    let posi = this.find(index);
    if (!posi) {
      return null;
    }

    let previousNode = this.at(index - 1);
    let currentNode = this.at(index);
    if (previousNode) {
      previousNode.nextNode = currentNode.nextNode;
    } else {
      this.head = currentNode.nextNode;
    }
  }
}
