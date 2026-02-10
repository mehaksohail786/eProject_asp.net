using System;
using System.Collections.Generic;

namespace Post_Office_New_Project.Models;

public partial class MyProduct
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public string Description { get; set; } = null!;

    public string Category { get; set; } = null!;

    public string CategoryName { get; set; } = null!;
}
