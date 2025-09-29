[ApiController]
[Route("api/[controller]")]
public class ProdutosController : ControllerBase
{
    private static List<Produto> _produtos = new()
    {
        new Produto { Id = 1, Nome = "Teclado Mecânico sem fio Logitech MX Mechanical Mini", Descricao = "Teclado gamer", Preco = 1200, Foto = "https://http2.mlstatic.com/D_NQ_NP_644568-MLU72748299471_112023-O.webp" },
        new Produto { Id = 2, Nome = "Mouse sem fio Logitech MX Master 3S - Grafite", Descricao = "Mouse", Preco = 566, Foto = "https://http2.mlstatic.com/D_NQ_NP_768669-MLU75720929309_042024-O.webp" }
    };

    [HttpGet]
    public IActionResult Get() => Ok(_produtos);

    [HttpPut("{id}/preco")]
    public IActionResult AtualizarPreco(int id, [FromBody] decimal novoPreco)
    {
        var produto = _produtos.FirstOrDefault(p => p.Id == id);
        if (produto == null) return NotFound();

        var media = _produtos.Average(p => p.Preco);
        if (novoPreco < media * 1.2m)
            return BadRequest("O novo valor deve ser pelo menos 20% maior que a média dos produtos.");

        produto.Preco = novoPreco;
        return Ok(produto);
    }
}