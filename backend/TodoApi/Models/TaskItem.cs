using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace TodoApi.Models;

[Table("Task")]
public class TaskItem
{
    [Key, Column("TaskID")]
    public int TaskId { get; set; }

    [Required, MaxLength(300)]
    public string Title { get; set; } = "";

    public bool Priority { get; set; }

    public bool Reminder { get; set; }

    [Required, MaxLength(20)]
    public string Status { get; set; } = "pending";

    [Column("Created_At")]
    public DateTime CreatedAt { get; set; }

    [Column("UserID")]
    public int UserId { get; set; }

    [Column("DaysID")]
    public int? DaysId { get; set; }
}