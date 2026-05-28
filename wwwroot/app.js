var apiUrl = "/api/Sach";

$(document).ready(function () {
    HienThiDanhSach();
});

// LẤY DANH SÁCH
function HienThiDanhSach() {
    $.ajax({
        url: apiUrl,
        method: "GET",
        success: function (data) {
            var html = "";
            $.each(data, function (i, item) {
                html += "<tr>";
                html += "<td>" + item.id + "</td>";
                html += "<td>" + item.title + "</td>";
                html += "<td>" + item.author + "</td>";
                html += "<td>" + item.price.toLocaleString("vi-VN") + "</td>";
                html += "<td class='text-center'>";
                html += "<button class='btn btn-warning btn-sm me-1' onclick='ChonSua(" + item.id + ")'>Sửa</button>";
                html += "<button class='btn btn-danger btn-sm' onclick='Xoa(" + item.id + ")'>Xóa</button>";
                html += "</td>";
                html += "</tr>";
            });
            $("#tbodySach").html(html);
            $("#tongSo").text(data.length);
        },
        error: function () {
            alert("Không kết nối được tới API");
        }
    });
}

// THÊM MỚI
function ThemMoi() {
    if (!KiemTra()) return;

    var sachMoi = {
        id: 0,
        title: $("#txtTitle").val().trim(),
        author: $("#txtAuthor").val().trim(),
        price: parseFloat($("#txtPrice").val())
    };

    $.ajax({
        url: apiUrl,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(sachMoi),
        success: function () {
            alert("Thêm sách thành công!");
            LamLai();
            HienThiDanhSach();
        },
        error: function (xhr) {
            HienThiLoi(xhr);
        }
    });
}

// CHỌN SỬA - LẤY DỮ LIỆU VÀO FORM
function ChonSua(id) {
    $.ajax({
        url: apiUrl + "/" + id,
        method: "GET",
        success: function (item) {
            $("#txtId").val(item.id);
            $("#txtTitle").val(item.title);
            $("#txtAuthor").val(item.author);
            $("#txtPrice").val(item.price);
        },
        error: function () {
            alert("Không tìm thấy sách");
        }
    });
}

// CẬP NHẬT
function CapNhat() {
    var id = parseInt($("#txtId").val());
    if (id <= 0) {
        alert("Vui lòng chọn sách cần cập nhật (bấm nút Sửa)");
        return;
    }

    if (!KiemTra()) return;

    var sach = {
        id: id,
        title: $("#txtTitle").val().trim(),
        author: $("#txtAuthor").val().trim(),
        price: parseFloat($("#txtPrice").val())
    };

    $.ajax({
        url: apiUrl + "/" + id,
        method: "PUT",
        contentType: "application/json",
        data: JSON.stringify(sach),
        success: function () {
            alert("Cập nhật thành công!");
            LamLai();
            HienThiDanhSach();
        },
        error: function (xhr) {
            HienThiLoi(xhr);
        }
    });
}

// XÓA
function Xoa(id) {
    if (!confirm("Bạn có chắc muốn xóa sách này?")) return;

    $.ajax({
        url: apiUrl + "/" + id,
        method: "DELETE",
        success: function () {
            alert("Xóa thành công!");
            HienThiDanhSach();
        },
        error: function () {
            alert("Xóa thất bại");
        }
    });
}

// LÀM LẠI FORM
function LamLai() {
    $("#txtId").val(0);
    $("#txtTitle").val("");
    $("#txtAuthor").val("");
    $("#txtPrice").val("");
}

// KIỂM TRA DỮ LIỆU TRƯỚC KHI GỬI
function KiemTra() {
    if ($("#txtTitle").val().trim() === "") {
        alert("Vui lòng nhập tên sách");
        return false;
    }
    if ($("#txtAuthor").val().trim() === "") {
        alert("Vui lòng nhập tác giả");
        return false;
    }
    var gia = parseFloat($("#txtPrice").val());
    if (isNaN(gia) || gia <= 0) {
        alert("Giá sách phải lớn hơn 0");
        return false;
    }
    return true;
}

// HIỂN THỊ LỖI TỪ API
function HienThiLoi(xhr) {
    var msg = "Có lỗi xảy ra";
    if (xhr.responseJSON) {
        if (xhr.responseJSON.errors) {
            var arr = [];
            $.each(xhr.responseJSON.errors, function (k, v) { arr.push(v.join(", ")); });
            msg = arr.join("\n");
        } else if (xhr.responseJSON.thongBao) {
            msg = xhr.responseJSON.thongBao;
        }
    }
    alert(msg);
}
