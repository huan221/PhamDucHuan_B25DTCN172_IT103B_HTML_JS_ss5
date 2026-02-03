let books = [];
let soLuong = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));
for (let i = 0; i < soLuong; i++) {
    let tenSach = prompt("Nhập tên cuốn sách thứ " + (i + 1) + ":");
    books.push(tenSach);
}
console.log("Tổng số sách đã được trả: " + books.length);
console.log("Danh sách sách đã trả:");
for (let i = 0; i < books.length; i++) {
    console.log((i + 1) + ". " + books[i]);
}
