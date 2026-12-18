# PICKATLAS — database-ready starter

This version reads product records from `products.json`. The site is static; `products.json` is the first simple product catalogue, not a secure backend or an automated affiliate API.

## Add a product
Edit `products.json` and add an object inside the `products` array:

```json
{
  "id": "sample-item-001",
  "name": "Product name",
  "category": "tech",
  "description": "An original, fact-checked short description.",
  "price": "Price checked on YYYY-MM-DD",
  "imageUrl": "",
  "productUrl": "https://seller.example/item",
  "affiliateUrl": ""
}
```

Allowed category values used by the current filters: `tech`, `home`, `everyday`.

- Use only product images and descriptions you are authorized to publish.
- Keep `affiliateUrl` empty until the relevant affiliate program approves the account and link.
- Do not invent prices, ratings, discounts, or product claims.
- Add a clear affiliate disclosure before publishing affiliate links.
- Never put API keys, passwords, or private tokens in this repository.

## Publish updates
Upload the changed `products.json` to the repository root and commit the change. GitHub Pages will redeploy automatically.
