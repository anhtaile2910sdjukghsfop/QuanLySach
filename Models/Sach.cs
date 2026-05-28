using System.ComponentModel.DataAnnotations;

namespace QuanLySach.Models
{
    public class Sach
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập tên sách")]
        [MaxLength(200)]
        public string Title { get; set; } = "";

        [Required(ErrorMessage = "Vui lòng nhập tác giả")]
        [MaxLength(100)]
        public string Author { get; set; } = "";

        [Range(1, double.MaxValue, ErrorMessage = "Giá sách phải lớn hơn 0")]
        public double Price { get; set; }
    }
}
