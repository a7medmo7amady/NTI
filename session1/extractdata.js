
const person = { name: "Alice", address: { street: "123 Main St", city: "Los Angeles", country: "USA" } };

let printAdd = (person) => {
    const { address: { city } } = person;
    console.log(`City: ${city}`);
    return city;
};

export { printAdd, person };