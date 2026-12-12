using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApi.Data;
using TodoApi.Models;

namespace TodoApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly TodoContext _db;
    private const int TestUserId = 1; // login comes in version 2

    public TasksController(TodoContext db)
    {
        _db = db;
    }

    // GET /api/tasks  or  /api/tasks?dayId=1
    [HttpGet]
    public async Task<ActionResult<List<TaskItem>>> GetAll([FromQuery] int? dayId)
    {
        var query = _db.Tasks.Where(t => t.UserId == TestUserId);
        if (dayId != null)
            query = query.Where(t => t.DaysId == dayId);

        return await query.OrderBy(t => t.TaskId).ToListAsync();
    }

    // GET /api/tasks/5
    [HttpGet("{id}")]
    public async Task<ActionResult<TaskItem>> GetOne(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        return task;
    }

    // POST /api/tasks   body: { "title": "Buy milk", "daysId": 2 }
    [HttpPost]
    public async Task<ActionResult<TaskItem>> Create(TaskItem task)
    {
        if (task.DaysId < 1 || task.DaysId > 7)
            return BadRequest("daysId must be between 1 and 7.");

        task.TaskId = 0;
        task.UserId = TestUserId;
        task.CreatedAt = DateTime.Now;

        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetOne), new { id = task.TaskId }, task);
    }

    // PUT /api/tasks/5   body: { "title": "...", "isDone": true, "daysId": 2 }
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, TaskItem updated)
    {
        if (updated.DaysId < 1 || updated.DaysId > 7)
            return BadRequest("daysId must be between 1 and 7.");

        var task = await _db.Tasks.FindAsync(id);
        if (task == null) return NotFound();

        task.Title = updated.Title;
        task.IsDone = updated.IsDone;
        task.DaysId = updated.DaysId;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/tasks/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task == null) return NotFound();

        _db.Tasks.Remove(task);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}