function sumArrays(...arrays) {
    const result = [];
    for (let arr of arrays) {
        const sum = arr.reduce((acc, curr) => acc + curr, 0);
        result.push(sum);
    }
    return result;
}

console.log(sumArrays([1, 2], [6, 7, 8], [12, 8]));