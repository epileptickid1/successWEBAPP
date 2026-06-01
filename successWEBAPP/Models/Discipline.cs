using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Cors;
using System.ComponentModel.DataAnnotations;

namespace successWEBAPP.Models
{
    public class Discipline
    {
        public int Id { get; set; }
        [Display(Name = "Дисципліна")]
        public string Name { get; set; } = string.Empty;

        public ICollection<Grade> Grades { get; set; } = new List<Grade>();
    }
}
