let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let soLuong = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
for (let i = 0; i < soLuong; i++) {
    let maThe;
    let trung;
    do {
        maThe = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");
        trung = false;

        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === maThe) {
                trung = true;
                break;
            }
        }
    } while (maThe === "" || trung);
    let ten;
    do {
        ten = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
    } while (ten === "");
    let maSachMuon = prompt(
        "Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):"
    );
    let soNgay;
    do {
        soNgay = Number(prompt("Nhập số ngày quá hạn:"));
    } while (soNgay < 0);
    readerCardIds.push(maThe);
    readerNames.push(ten);
    borrowedBookCodes.push(maSachMuon);
    overdueDays.push(soNgay);
}
let dem10Ngay = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        dem10Ngay++;
    }
}
console.log("Tổng số bạn đọc quá hạn từ 10 ngày trở lên: " + dem10Ngay);
console.log("Danh sách mã thẻ bạn đọc mượn cả sách JS và PYT:");
for (let i = 0; i < borrowedBookCodes.length; i++) {
    let chuoi = borrowedBookCodes[i].toUpperCase();
    if (chuoi.indexOf("JS") !== -1 && chuoi.indexOf("PYT") !== -1) {
        console.log(readerCardIds[i]);
    }
}
let max = overdueDays[0];
let viTriMax = 0;

for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > max) {
        max = overdueDays[i];
        viTriMax = i;
    }
}

console.log(
    "Bạn đọc có số ngày quá hạn cao nhất: " + readerNames[viTriMax]
);
let dem7Ngay = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        dem7Ngay++;
    }
}

if (dem7Ngay === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (dem7Ngay >= 1 && dem7Ngay <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
