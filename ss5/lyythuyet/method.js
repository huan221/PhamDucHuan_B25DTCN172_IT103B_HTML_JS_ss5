/*

Các phương thức làm việc với mảng:
1.indexOf() : kiểm tra xem phần tử có tồn tại trong mảng hay không?
  + Nếu có trả về index
  + Nếu không có trả về -1
2.includes() : kiểm tra phần tử có tồn tại trong mảng hay không? 
  +Trả về true || false
3. reverse(): Đảo ngược các phẩn tử trong mảng
4.join() : Nối các phẩn tử trong mảng thành string
5.split() : Chuyển string sang mảng
6.slice( start, end) : Cắt, Sao chép
7.concat() : 
*/
let students = ["Thu", "Hoa", "Hồng", "Lan"];
students.reverse();
console.log("students", students);

let result = students.indexOf("Lan");
//console.log("result", result);

if(result !=1){
    students.splice(result, 1);
}else{
    console.log("Sinh viên không tồn tại!");

}

/*
    nhập tên sinh viên bất kỳ, kiểm tra sinh viên có tồn tại
    trong mảng students hay không?

*/
//let studentName= prompt("nhập tên SV");
let flag=0
for (let i = 0; i < students.length; i++) {
    if(students[i] == "Hoa") {
        console.log("có");
        flag=1;
        break;
    } 
}
if(flag){
    //console.log("Có tồn tại sinh viên");
} else{
    //console.log("Không có");

}

let courses= ["HTML", "CSS", "JS", "Python", "Java"]; //HTML_CSS_JS
let slice_courses= courses.slice(0,3);
console.log("slice_courses",slice_courses);
let fullName= "lê minh thư";
console.log(fullName.split("_"));

let scores = [7 ,8, 4, 5, 6];

//tính điểm trung bình của lớp.
let sum = 0;
for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
}
let average = sum / scores.length;
console.log("Điểm trung bình của lớp là:", average);
// tìm điểm lớn nhất 
let max = scores[0];
for (let i = 1; i < scores.length; i++) {
    if(scores[i] > max){
        max = scores[i];
    }
}
console.log("Điểm lớn nhất là:", max);