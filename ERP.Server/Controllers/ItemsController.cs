using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace ERP.Server.Controllers
{
    public class ItemDto
    {
        public string Name { get; set; } = string.Empty;
        public string Brand { get; set; } = string.Empty;
        public string SubBrand { get; set; } = string.Empty;
        public decimal CostPrice { get; set; }
        public decimal SalePrice { get; set; }
        public decimal Margin { get; set; }
    }

    [Route("api/[controller]")]
    [ApiController]
    public class ItemsController : ControllerBase
    {
        private static List<ItemDto> _items = new List<ItemDto>();

        [HttpGet]
        public ActionResult<IEnumerable<ItemDto>> GetItems()
        {
            return Ok(_items);
        }

        [HttpPost]
        public ActionResult<ItemDto> CreateItem([FromBody] ItemDto newItem)
        {
            _items.Add(newItem);
            return Ok(newItem);
        }
    }
}