let booksId = [];
let booksName = [];
let bookStatus = [];

let soLuong = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < soLuong; i++) {

    let maSach;
    do {
        maSach = prompt("Nhập mã sách thứ " + (i + 1) + ":");
    } while (maSach === "");
    let tenSach;
    do {
        tenSach = prompt("Nhập tên sách thứ " + (i + 1) + ":");
    } while (tenSach === "");
    let chon;
    do {
        chon = Number(prompt(
            "Nhập tình trạng sách:\n" +
            "1. Hỏng nhẹ\n" +
            "2. Hỏng nặng\n" +
            "3. Cần sửa gấp"
        ));
    } while (chon < 1 || chon > 3);

    let tinhTrang = "";
    if (chon === 1) tinhTrang = "Hỏng nhẹ";
    else if (chon === 2) tinhTrang = "Hỏng nặng";
    else tinhTrang = "Cần sửa gấp";
    booksId.push(maSach);
    booksName.push(tenSach);
    bookStatus.push(tinhTrang);
}
function inDanhSach() {
    console.log("Danh sách sách hiện tại:");
    for (let i = 0; i < booksId.length; i++) {
        console.log(
            (i + 1) + ". " +
            booksId[i] + " | " +
            booksName[i] + " | " +
            bookStatus[i]
        );
    }
}

inDanhSach();
while (true) {
    let luaChon = Number(prompt(
        "Bạn muốn làm gì?\n" +
        "1. Sửa tình trạng sách\n" +
        "2. Loại bỏ sách\n" +
        "0. Kết thúc"
    ));

    if (luaChon === 0) break;

    if (luaChon === 1) {
        let maCanSua = prompt("Nhập mã sách cần sửa:");
        let timThay = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === maCanSua) {
                timThay = i;
                break;
            }
        }

        if (timThay !== -1) {
            let chonMoi = Number(prompt(
                "Chọn tình trạng mới:\n" +
                "1. Hỏng nhẹ\n" +
                "2. Hỏng nặng\n" +
                "3. Cần sửa gấp\n" +
                "4. Đã sửa xong\n" +
                "5. Loại bỏ"
            ));

            let trangThaiMoi = "";
            if (chonMoi === 1) trangThaiMoi = "Hỏng nhẹ";
            else if (chonMoi === 2) trangThaiMoi = "Hỏng nặng";
            else if (chonMoi === 3) trangThaiMoi = "Cần sửa gấp";
            else if (chonMoi === 4) trangThaiMoi = "Đã sửa xong";
            else if (chonMoi === 5) trangThaiMoi = "Loại bỏ";

            bookStatus[timThay] = trangThaiMoi;
        }

        inDanhSach();
    }

    if (luaChon === 2) {
        let maCanXoa = prompt("Nhập mã sách cần xóa:");
        let viTri = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === maCanXoa) {
                viTri = i;
                break;
            }
        }

        if (viTri !== -1) {
            booksId.splice(viTri, 1);
            booksName.splice(viTri, 1);
            bookStatus.splice(viTri, 1);
        }

        inDanhSach();
    }
}

let demDaSua = 0;
let demLoaiBo = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") demDaSua++;
    if (bookStatus[i] === "Loại bỏ") demLoaiBo++;
}

console.log("===== BÁO CÁO CUỐI =====");
console.log("Tổng số sách còn lại: " + booksId.length);
console.log("Số sách đã sửa xong: " + demDaSua);
console.log("Số sách loại bỏ: " + demLoaiBo);

if (booksId.length > 0) {
    inDanhSach();
} else {
    console.log("Không còn sách nào trong danh sách.");
}
