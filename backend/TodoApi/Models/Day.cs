using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace TodoApi.Models;

[Table("Days")]
public class Day
{
    [Key, Column("DaysID")]
    public int DaysId { get; set; }

    public string Name { get; set; } = "";
}