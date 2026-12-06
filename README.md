# Project 03 — Responsive Product Pricing Cards

A responsive SaaS-style pricing section built with semantic HTML5, CSS Grid, and vanilla JavaScript.

## Features
- Three pricing plans: Starter, Pro, and Team
- Monthly / Yearly billing toggle
- All prices and billing labels update with JavaScript
- Price values are stored in HTML `data-monthly` and `data-yearly` attributes
- Popular and Best Value ribbon badges
- CSS hover effects using `transform: translateY(-6px)` and transitions
- Reduced-motion support with `prefers-reduced-motion`
- Responsive layout; cards stack below 800px and Popular appears first
- Accessible toggle buttons with `aria-pressed`
- Visible keyboard focus styles
- Five listed features per plan
- Sample prices only; no real company pricing or logos

## Project structure
```text
responsive-product-pricing-cards/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or open it directly in a modern browser.
4. Click Monthly and Yearly and confirm all three prices and labels change.

## Test before submission
- [ ] Three plans are visible on desktop
- [ ] Pro is highlighted as Popular
- [ ] Team has a Best Value ribbon
- [ ] Monthly and Yearly toggles update every price and billing label
- [ ] Yearly amounts are about 20% cheaper than 12 monthly payments
- [ ] Hover effects lift the cards smoothly
- [ ] Reduced-motion preference disables movement
- [ ] Layout is usable at 360px, 768px, and 1280px
- [ ] Toggle buttons work with keyboard and expose `aria-pressed`

## Required submission items from the project guide
1. Link to the live page
2. Link to the source code
3. A screenshot of the Monthly view and a screenshot of the Yearly view

To publish, push the project to GitHub and deploy the static page with GitHub Pages or another static hosting provider. The CTA links are demo email links; replace `hello@example.com` with your own contact address if needed.
