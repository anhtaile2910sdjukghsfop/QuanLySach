using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuanLySach.Models;

namespace QuanLySach.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SachController : ControllerBase
    {
        private readonly QuanLySachContext db;

        public SachController(QuanLySachContext context)
        {
            db = context;
        }

        [HttpGet]
        public IActionResult LayDanhSach()
        {
            var ds = db.Sachs.ToList();
            return Ok(ds);
        }

        [HttpGet("{id}")]
        public IActionResult LayTheoId(int id)
        {
            var s = db.Sachs.Find(id);
            if (s == null)
            {
                return NotFound(new { thongBao = "Không tìm thấy sách" });
            }
            return Ok(s);
        }

        [HttpPost]
        public IActionResult ThemSach([FromBody] Sach sach)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            db.Sachs.Add(sach);
            db.SaveChanges();

            return CreatedAtAction(nameof(LayTheoId), new { id = sach.Id }, sach);
        }

        [HttpPut("{id}")]
        public IActionResult CapNhatSach(int id, [FromBody] Sach sach)
        {
            if (id != sach.Id)
            {
                return BadRequest(new { thongBao = "Id không khớp" });
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var sachCu = db.Sachs.Find(id);
            if (sachCu == null)
            {
                return NotFound(new { thongBao = "Không tìm thấy sách để cập nhật" });
            }

            sachCu.Title = sach.Title;
            sachCu.Author = sach.Author;
            sachCu.Price = sach.Price;
            db.SaveChanges();

            return Ok(new { thongBao = "Cập nhật thành công" });
        }

        [HttpDelete("{id}")]
        public IActionResult XoaSach(int id)
        {
            var s = db.Sachs.Find(id);
            if (s == null)
            {
                return NotFound(new { thongBao = "Không tìm thấy sách để xóa" });
            }

            db.Sachs.Remove(s);
            db.SaveChanges();

            return Ok(new { thongBao = "Xóa sách thành công" });
        }
    }
}
