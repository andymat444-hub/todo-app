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
    private static readonly string[] ValidStatuses = { "pending", "completed", "ignored" };

    public TasksController(TodoContext db)
    {
        _db = db;
    }

    // Checks the data sent by the frontend. Returns an error message, or null if all is OK.
    private static string? Validate(TaskItem task)
    {
        if (string.IsNullOrWhiteSpace(task.Title))
            return "Title cannot be empty.";
        if (!ValidStatuses.Contains(task.Status))
            return "Status must be pending, completed or ignored.";
        if (task.DaysId != null && (task.DaysId < 1 || task.DaysId > 7))
            return "daysId must be between 1 and 7, or null.";
        return null;
    }

    // GET /api/tasks   (optional filters: ?status=pending  and  ?dayId=1)
    [HttpGet]
    public async Task<ActionResult<List<TaskItem>>> GetAll([FromQuery] int? dayId, [FromQuery] string? status)
    {
        var query = _db.Tasks.Where(t => t.UserId == TestUserId);
        if (dayId != null)
            query = query.Where(t => t.DaysId == dayId);
        if (status != null)
            query = query.Where(t => t.Status == status);

        return await query.OrderByDescending(t => t.TaskId).ToListAsync();
    }

    // GET /api/tasks/5
    [HttpGet("{id}")]
    public async Task<ActionResult<TaskItem>> GetOne(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        return task;
    }

    // POST /api/tasks   body: { "title": "Buy milk", "priority": true, "reminder": false }
    [HttpPost]
    public async Task<ActionResult<TaskItem>> Create(TaskItem task)
    {
        var error = Validate(task);
        if (error != null) return BadRequest(error);

        task.Title = task.Title.Trim();
        task.TaskId = 0;
        task.UserId = TestUserId;
        task.CreatedAt = DateTime.Now;

        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetOne), new { id = task.TaskId }, task);
    }

    // PUT /api/tasks/5   body: { "title": "...", "priority": false, "reminder": false, "status": "completed" }
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, TaskItem updated)
    {
        var error = Validate(updated);
        if (error != null) return BadRequest(error);

        var task = await _db.Tasks.FindAsync(id);
        if (task == null) return NotFound();

        task.Title = updated.Title.Trim();
        task.Priority = updated.Priority;
        task.Reminder = updated.Reminder;
        task.Status = updated.Status;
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