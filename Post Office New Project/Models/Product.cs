using System;
using System.Collections.Generic;

namespace Post_Office_New_Project.Models;

public partial class Product
{
    public int ProductId { get; set; }

    public string ProductName { get; set; } = null!;

    public int ProductPrice { get; set; }

    public string ProductImage { get; set; } = null!;

    public int ProductCatId { get; set; }

    public virtual Category ProductCat { get; set; } = null!;
}
