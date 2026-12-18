# PICKATLAS starter website

This is a responsive static-site prototype for PICKATLAS. It includes:
- English/Korean language toggle
- Product search and category filters
- Affiliate disclosure section
- Responsive layout for desktop and mobile

## Important before publishing
This is a front-end starter, not a live website or a connected affiliate system.
The three product cards are placeholders. Replace them only with products and assets
that you are authorized to promote. Do not publish unverified prices, ratings, images,
or affiliate claims.

## Free deployment route
A simple route is GitHub Pages:
1. Create/sign in to a GitHub account.
2. Create a new public repository named `pickatlas`.
3. Upload `index.html`, `styles.css`, and `app.js` to the repository root.
4. Open Settings -> Pages.
5. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
6. GitHub will provide a public `github.io` address after deployment.

A custom domain is optional and usually costs money. Do not purchase one until the project is validated.

## Next integration stage
Connect a controlled product database and approved affiliate APIs. Keep API secrets in a server-side secret store
or Apps Script Properties; never put secrets in browser JavaScript or share them in chat.
Keep new content in REVIEW status until manually approved.
