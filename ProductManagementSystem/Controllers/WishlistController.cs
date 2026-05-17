using Microsoft.AspNetCore.Mvc;

namespace ProductManagementSystem.Controllers
{
    public class WishlistController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}