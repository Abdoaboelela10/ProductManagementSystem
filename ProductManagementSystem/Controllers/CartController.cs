using Microsoft.AspNetCore.Mvc;

namespace ProductManagementSystem.Controllers
{
    public class CartController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}