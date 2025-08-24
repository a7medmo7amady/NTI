let findmaxnmin = (...numbers) => {
    let max = Math.max(...numbers);
    let min = Math.min(...numbers);

    console.log(`Maximum value: ${max}`);
    console.log(`Minimum value: ${min}`);

    return { min, max };
};

export default findmaxnmin;

