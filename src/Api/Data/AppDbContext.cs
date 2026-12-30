using Microsoft.EntityFrameworkCore;
using BlueprintBase.Api.Features.Parts;

namespace BlueprintBase.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
  public DbSet<PartItem> PartItems { get; set; } = null!;

  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    modelBuilder.Entity<PartItem>(entity =>
    {
      entity.Property(e => e.Id)
        .UseIdentityByDefaultColumn();

      entity.Property(e => e.CreatedAt)
        .HasDefaultValueSql("NOW()");
    });
  }
}
