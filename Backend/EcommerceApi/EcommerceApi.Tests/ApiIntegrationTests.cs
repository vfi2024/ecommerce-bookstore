using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;

namespace EcommerceApi.Tests;

public class ApiIntegrationTests : IClassFixture<ApiFactory>
{
    private readonly HttpClient _client;

    public ApiIntegrationTests(ApiFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetProduse_FaraToken_Returneaza200()
    {
        var response = await _client.GetAsync("/produse");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task PostComenzi_FaraToken_Returneaza401()
    {
        var dto = new { linii = new[] { new { produsId = 1, cantitate = 1 } } };

        var response = await _client.PostAsJsonAsync("/comenzi", dto);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task RegisterApoiLogin_ReturneazaTokenCareDeschideEndpointulProtejat()
    {
        var email = $"test-{Guid.NewGuid()}@test.com";
        var parola = "Parola123!";

        // Register
        var register = await _client.PostAsJsonAsync("/auth/register",
            new { email, parola, numeComplet = "Utilizator Test" });
        Assert.True(register.IsSuccessStatusCode);

        // Login
        var login = await _client.PostAsJsonAsync("/auth/login", new { email, parola });
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);

        var json = await login.Content.ReadFromJsonAsync<JsonElement>();
        var token = json.GetProperty("token").GetString();
        Assert.False(string.IsNullOrWhiteSpace(token));

        // Cu token, endpointul protejat nu mai dă 401
        _client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", token);

        var comanda = await _client.PostAsJsonAsync("/comenzi",
            new { linii = new[] { new { produsId = 1, cantitate = 1 } } });

        Assert.NotEqual(HttpStatusCode.Unauthorized, comanda.StatusCode);
    }
}