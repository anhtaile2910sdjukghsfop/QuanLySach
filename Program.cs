using Microsoft.EntityFrameworkCore;
using QuanLySach.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Cau hinh ket noi CSDL
var connectionString = builder.Configuration.GetConnectionString("MyConnection");
builder.Services.AddDbContext<QuanLySachContext>(options =>
    options.UseSqlServer(connectionString));

// Cho phep goi API tu trang HTML
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", p =>
    {
        p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors("AllowAll");
app.UseAuthorization();
app.MapControllers();

app.Run();
