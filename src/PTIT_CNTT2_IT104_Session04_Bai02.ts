let listStudent: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3]

let total = listStudent.reduce((acc, element) => acc + element, 0);
console.log(`Điểm trung bình là: ${total / listStudent.length}`);
