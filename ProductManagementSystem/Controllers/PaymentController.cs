using Microsoft.AspNetCore.Mvc;

namespace ProductManagementSystem.Controllers
{
    public class PaymentController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}