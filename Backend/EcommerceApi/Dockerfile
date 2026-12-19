# Etapa 1: compilare (imagine mare, cu SDK)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# copiem întâi doar .csproj-urile și facem restore (se refolosește din cache)
COPY EcommerceApi/EcommerceApi.csproj EcommerceApi/
COPY EcommerceApi.Application/EcommerceApi.Application.csproj EcommerceApi.Application/
COPY EcommerceApi.Domain/EcommerceApi.Domain.csproj EcommerceApi.Domain/
COPY EcommerceApi.Infrastructure/EcommerceApi.Infrastructure.csproj EcommerceApi.Infrastructure/
RUN dotnet restore EcommerceApi/EcommerceApi.csproj

# apoi tot codul și publicăm
COPY . .
RUN dotnet publish EcommerceApi/EcommerceApi.csproj -c Release -o /app/publish --no-restore

# Etapa 2: rulare (imagine mică, doar runtime)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "EcommerceApi.dll"]