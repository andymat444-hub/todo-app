using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class  DaysController : ControllerBase
{
    private readonly TodoContext _db;
    public DaysController(TodoContext db)
    {
        _db = db;
    }

    // GET /api/days
    [HttpGet]
    public async Task<ActionResult<List<Day>>> GetAll()
    {
        return await _db.Days.OrderBy(d => d.DaysId).ToListAsync();
    }
}