function insertArray(arr1, arr2, position) {
    if (position < 0 || position > arr1.length) {
        return "Vị trí không hợp lệ";
    }

    const result = [...arr1.slice(0, position), ...arr2, ...arr1.slice(position)];
    return result;
}

console.log(insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3));
console.log(insertArray(['a', 'b', 'e', 'f'], ['c', 'd'], 2));
console.log(insertArray([1, 2, 3], [4, 5], 5)); // Vị trí không hợp lệ