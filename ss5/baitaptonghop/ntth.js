let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

function showMenu() {
  return prompt(
`--- THƯ VIỆN KHOA HỌC ---
1. Xem danh sách
2. Nhập sách mới
3. Mượn sách (Xóa)
4. Sửa tên sách
5. Sắp xếp kệ
0. Thoát

Bạn chọn:`
  );
}

function showBooks() {
  console.log(`=> Danh sách hiện tại (${books.length} cuốn):`);
  for (let i = 0; i < books.length; i++) {
    console.log(`${i + 1}. ${books[i]}`);
  }
}

while (true) {
  let choice = showMenu();
  if (choice === null) break;

  choice = choice.trim();

  if (choice === "0") {
    alert("Đã thoát chương trình!");
    break;
  }
  if (choice === "1") {
    if (books.length === 0) {
      console.log("=> Kho đang trống (0 cuốn).");
    } else {
      showBooks();
    }
    }
  else if (choice === "2") {
    let newBook = prompt("Nhập tên sách mới:");
    if (newBook === null) continue;

    newBook = newBook.trim();
    if (newBook === "") {
      console.log("=> Lỗi: Tên sách không được để trống!");
      continue;
    }

    books.push(newBook);
    console.log(`=> Đã thêm thành công: '${newBook}'`);
  }


  else if (choice === "3") {
    let borrowName = prompt("Nhập tên sách muốn mượn:");
    if (borrowName === null) continue;

    borrowName = borrowName.trim();
    if (borrowName === "") {
      console.log("=> Lỗi: Bạn chưa nhập tên sách!");
      continue;
    }

    let index = books.indexOf(borrowName);

    if (index === -1) {
      console.log(`=> Lỗi: Không tìm thấy sách ${borrowName}!`);
    } else {
      books.splice(index, 1);
      console.log(`=> Đã cho mượn cuốn '${borrowName}'.`);
    }
  }
  else if (choice === "4") {
    let oldName = prompt("Nhập tên sách cũ cần sửa:");
    if (oldName === null) continue;

    oldName = oldName.trim();
    if (oldName === "") {
      console.log("=> Lỗi: Bạn chưa nhập tên sách cũ!");
      continue;
    }

    let index = books.indexOf(oldName);
    if (index === -1) {
      console.log(`=> Lỗi: Không tìm thấy sách '${oldName}'!`);
      continue;
    }

    let newName = prompt("Nhập tên sách mới:");
    if (newName === null) continue;

    newName = newName.trim();
    if (newName === "") {
      console.log("=> Lỗi: Tên sách mới không được để trống!");
      continue;
    }

    books[index] = newName;
    console.log(`=> Đã cập nhật: '${oldName}' -> '${newName}'`);
  }

  
  else if (choice === "5") {
    books.sort(); 
    console.log("=> Danh sách sau khi sắp xếp:");
    showBooks();
  }

  
  else {
    console.log("=> Lựa chọn không hợp lệ. Vui lòng chọn 0-5.");
  }
}
