using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace successWEBAPP.Models
{
    public class Grade
    {
        public int Id { get; set; }
        public int StudentId { get; set; }
        public int DisciplineId { get; set; }
        public int Value { get; set; }       
        public DateTime Date { get; set; }

        [JsonIgnore]
        public Student? Student { get; set; }
        [JsonIgnore]
        public Discipline? Discipline { get; set; }
    }
}
