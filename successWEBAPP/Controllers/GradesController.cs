using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using successWEBAPP.Models;

[Route("api/[controller]")]
[ApiController]
public class GradesController : ControllerBase
{
    private readonly successAPIContext _context;
    public GradesController(successAPIContext context)
    {
        _context = context;
    }

    // GET: api/Grade
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Grade>>> GetGrade()
    {
        return await _context.Grades.ToListAsync();
    }

    // GET: api/Grade/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Grade>> GetGrade(int id)
    {
        var grade = await _context.Grades.FindAsync(id);

        if (grade == null)
        {
            return NotFound();
        }

        return grade;
    }

    // PUT: api/Grade/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutGrade(int? id, Grade grade)
    {
        if (id != grade.Id)
        {
            return BadRequest();
        }

        _context.Entry(grade).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!GradeExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/Grade
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Grade>> PostGrade(Grade grade)
    {
        _context.Grades.Add(grade);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetGrade", new { id = grade.Id }, grade);
    }

    // DELETE: api/Grade/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteGrade(int? id)
    {
        var grade = await _context.Grades.FindAsync(id);
        if (grade == null)
        {
            return NotFound();
        }

        _context.Grades.Remove(grade);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool GradeExists(int? id)
    {
        return _context.Grades.Any(e => e.Id == id);
    }
}
