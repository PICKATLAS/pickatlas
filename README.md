# PICKATLAS — Coupang Partners-ready website

## Upload
1. Unzip this folder.
2. In the existing GitHub repository, upload/replace these five files:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `products.json`
   - `README.md`
3. Wait for GitHub Pages to publish, then refresh the site.

Do not delete the repository or change its Pages settings.

## Add products
Edit `products.json`. Example structure (replace all sample values with real, verified information):

```json
{
  "products": [
    {
      "id": "item-001",
      "name": "상품명",
      "name_en": "Product name",
      "category": "생활",
      "description": "직접 확인한 상품 특징과 구매 시 고려할 점을 작성합니다.",
      "description_en": "A concise, factual product summary.",
      "tags": ["키워드"],
      "image_url": "https://example.com/your-authorized-image.jpg",
      "affiliate_url": "https://link.coupang.com/your-approved-affiliate-link"
    }
  ]
}
```

- `affiliate_url` must be a real Coupang Partners link generated in the user's approved account.
- Do not publish placeholder URLs, fabricated prices, unverified claims, or images without permission.
- `image_url` should point to an image you own or are authorized to use.
- Keep JSON syntax valid (double quotes, commas between properties).

## Disclosure
The Coupang Partners disclosure is shown before the product search/listing area, beside each product's affiliate link, and in the footer. The Korean disclosure wording is: “이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.” Keep all disclosure placements visible and confirm current Coupang Partners guidance before publishing affiliate content.

## Important limitations
This is a static GitHub Pages site. `products.json` is a public data file, not a secure database or backend. It does not automatically import products, generate affiliate links, or publish content. Add and verify product records manually for now.

Coupang Partners approval and compliance are determined by Coupang. Register the promotional website and follow the current program rules. The website update itself does not guarantee approval.
