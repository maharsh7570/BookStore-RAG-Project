namespace BookStore.Api.Models;


public class Book
{
    public int Id { get; set; }

    public string Title { get; set; } = "";

    public double Price { get; set; }

    public int Quantity { get; set; }
}


public class User{
    public int Id {get;set;}
    public string Email {get;set;} = "";
    public string Password {get;set;} = "";
    public string Role {get;set;} = "User";

}