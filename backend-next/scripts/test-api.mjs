const baseUrl = process.env.API_BASE_URL ?? "http://127.0.0.1:3000"

async function test(name, path, expectedStatuses = [200]) {
  const response = await fetch(`${baseUrl}${path}`)
  const body = await response.text()
  const ok = expectedStatuses.includes(response.status)
  console.log(`${ok ? "✓" : "✗"} ${name}: ${response.status}`)
  console.log(body.slice(0, 500))
  if (!ok) process.exitCode = 1
}

await test("Health", "/api/health", [200, 503])
await test("Products", "/api/products", [200])
await test("Product detail", "/api/product/heybike-galaxy-t", [200])
