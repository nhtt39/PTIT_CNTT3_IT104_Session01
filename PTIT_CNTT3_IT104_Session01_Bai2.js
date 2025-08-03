const a = 5;
const arr = [1, 2, 3];

try {
  a = 10;
} catch (error) {
  console.log("Lỗi khi thay đổi giá trị của a:", error.message);
}

arr.push(4);

console.log("Giá trị của a:", a);
console.log("Mảng arr sau khi thêm phần tử:", arr);

// Lỗi khi thay đổi giá trị của biến số nguyên (a)
// Vì khi cố gắng gán a = 10,sẽ ra lỗi TypeError: Assignment to constant variable, việc thay đổi giá trị của một biến const là không được phép. Điều này đảm bảo rằng giá trị của a luôn cố định là 5.
// Không lỗi khi thêm phần tử vào mảng (arr)
// Vì phương thức push thay đổi nội dung của mảng (thêm phần tử 4), nhưng không thay đổi tham chiếu của biến arr. Do đó, thao tác này hợp lệ và không gây lỗi.
