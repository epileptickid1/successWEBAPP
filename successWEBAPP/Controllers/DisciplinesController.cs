using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using successWEBAPP.Models;

[Route("api/[controller]")]
[ApiController]
public class DisciplinesController : ControllerBase
{
    private readonly successAPIContext _context;
    public DisciplinesController(successAPIContext context)
    {
        _context = context;
    }

    // GET: api/Discipline
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Discipline>>> GetDiscipline()
    {
        return await _context.Disciplines.ToListAsync();
    }

    // GET: api/Discipline/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Discipline>> GetDiscipline(int id)
    {
        var discipline = await _context.Disciplines.FindAsync(id);

        if (discipline == null)
        {
            return NotFound();
        }

        return discipline;
    }

    // PUT: api/Discipline/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutDiscipline(int? id, Discipline discipline)
    {
        if (id != discipline.Id)
        {
            return BadRequest();
        }

        _context.Entry(discipline).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!DisciplineExists(id))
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

    // POST: api/Discipline
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Discipline>> PostDiscipline(Discipline discipline)
    {
        _context.Disciplines.Add(discipline);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetDiscipline", new { id = discipline.Id }, discipline);
    }

    // DELETE: api/Discipline/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDiscipline(int? id)
    {
        var discipline = await _context.Disciplines.FindAsync(id);
        if (discipline == null)
        {
            return NotFound();
        }

        _context.Disciplines.Remove(discipline);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool DisciplineExists(int? id)
    {
        return _context.Disciplines.Any(e => e.Id == id);
    }
}
