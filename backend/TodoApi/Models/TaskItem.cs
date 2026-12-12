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

    [Column("Is_Done")]
    public bool IsDone { get; set; }

    [Column("Created_At")]
    public DateTime CreatedAt { get; set; }

    [Column("UserID")]
    public int UserId { get; set; }

    [Column("DaysID")]
    public int DaysId { get; set; }
}