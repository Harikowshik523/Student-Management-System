using Microsoft.AspNetCore.Mvc;
using StudentManagementAPI.Data;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public StudentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult GetStudents()
    {
        return Ok(_context.Students.ToList());
    }

    [HttpPost]
    public IActionResult AddStudent(Student student)
    {
        _context.Students.Add(student);
        _context.SaveChanges();

        return Ok(student);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateStudent(int id, Student student)
    {
        var existing = _context.Students.Find(id);

        if (existing == null)
            return NotFound();

        existing.Name = student.Name;
        existing.Email = student.Email;
        existing.Department = student.Department;

        _context.SaveChanges();

        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteStudent(int id)
    {
        var student = _context.Students.Find(id);

        if (student == null)
            return NotFound();

        _context.Students.Remove(student);
        _context.SaveChanges();

        return Ok();
    }
}