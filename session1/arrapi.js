
export function APi() {
    var fruits = ["apple", "strawberry", "banana", "orange", "mango"];

    const allStrings = fruits.every(fruit => typeof fruit == "string");
    console.log("All elements are strings:", allStrings);

    const someStartWithA = fruits.some(fruit => fruit.startsWith("a"));
    console.log("Some elements start with 'a':", someStartWithA);

    const filteredFruits = fruits.filter(fruit => fruit.startsWith("b") || fruit.startsWith("s"));
    console.log("Filtered (starts with b or s):", filteredFruits);

    const likedFruits = fruits.map(fruit => `I like ${fruit}`);
    console.log("Liked fruits array:", likedFruits);

    likedFruits.forEach(sentence => console.log(sentence));
}
