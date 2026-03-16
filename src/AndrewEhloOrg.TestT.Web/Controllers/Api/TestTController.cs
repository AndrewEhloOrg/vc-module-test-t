using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Permissions = AndrewEhloOrg.TestT.Core.ModuleConstants.Security.Permissions;

namespace AndrewEhloOrg.TestT.Web.Controllers.Api;

[Authorize]
[Route("api/test-t")]
public class TestTController : Controller
{
    // GET: api/test-t
    /// <summary>
    /// Get message
    /// </summary>
    /// <remarks>Return "Hello world!" message</remarks>
    [HttpGet]
    [Route("")]
    [Authorize(Permissions.Read)]
    public ActionResult<string> Get()
    {
        return Ok(new { result = "Hello world!" });
    }
}
