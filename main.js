import { LinkedList } from "./LinkedList.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

//console.log(list.tail());
//console.log(list.at(2));
//list.pop()
//console.log(list.contains("parrot"));
//console.log(list.find(0));
console.log(list.toString());
//list.insertAt("horse", 1)
//list.removeAt(1)
