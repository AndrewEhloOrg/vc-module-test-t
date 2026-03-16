using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using AndrewEhloOrg.TestT.Data.Repositories;

namespace AndrewEhloOrg.TestT.Data.SqlServer;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<TestTDbContext>
{
    public TestTDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<TestTDbContext>();
        var connectionString = args.Length != 0 ? args[0] : "Server=(local);User=virto;Password=virto;Database=VirtoCommerce3;";

        builder.UseSqlServer(
            connectionString,
            options => options.MigrationsAssembly(typeof(SqlServerDataAssemblyMarker).Assembly.GetName().Name));

        return new TestTDbContext(builder.Options);
    }
}
