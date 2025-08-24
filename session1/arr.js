let arr = ["Orange", 10, 3, 7, "Apple", 60, "Banana", 23, "Mango", 8];  
export let EvenNums = (arr) => {
  let numbers = arr.filter(item => typeof item == "number" && item % 2 == 0) ;
  return numbers ;
};
export let  getindexing = (arr) => {
    let strings = arr.filter(item => typeof item == "string" && item.startsWith("A") );
    return strings;
}
