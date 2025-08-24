import { APi } from "./arrapi.js";
import findmaxnmin from "./maxnmin.js";
import { EvenNums, getindexing } from "./arr.js";
import { printAdd, person } from "./extractdata.js";
import swaping from "./swap.js";
import greet from "./greeting.js";


greet("Ahmad");
APi();
const { min, max } = findmaxnmin(3, 9, -2, 15, 7);
console.log("Results from findmaxnmin:", { min, max });

const arrayy = ["Orange", 10, 3, 7, "Apple", 60, "Banana", 23, "Mango", 8];
console.log("Even numbers:", EvenNums(arrayy));
console.log("Strings starting with A:", getindexing(arrayy));

const city = printAdd(person);

const [swappedFirst, swappedSecond] = swaping(5, 10);
console.log("Swap result:", { swappedFirst, swappedSecond });
