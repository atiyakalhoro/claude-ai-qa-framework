---
name: Project Context — Sauce Demo
description: Application under test details, credentials, known behaviours and environment
type: project
---

## Application Under Test

- **Name:** Sauce Demo
- **URL:** https://www.saucedemo.com
- **Type:** E-commerce web application (demo/training app)
- **Purpose:** QA practice and portfolio demonstration

## Test Users

| Username | Password | Behaviour |
|---|---|---|
| standard_user | secret_sauce | Normal user — all features work |
| problem_user | secret_sauce | Broken images, form bugs |
| performance_glitch_user | secret_sauce | Slow page loads |
| locked_out_user | secret_sauce | Login blocked |

## Key Modules

- **Login** — username/password authentication
- **Product Listing** — browse, sort, filter products
- **Product Detail** — view individual product info
- **Cart** — add/remove items, view cart
- **Checkout** — 3-step checkout flow (info → overview → complete)
- **Navigation** — burger menu, logout, reset app state

## Known Application Behaviours

- Sorting by price works for standard_user but is broken for problem_user
- problem_user has broken product images across the listing page
- locked_out_user receives an error message on login attempt
- performance_glitch_user experiences deliberate slow load times

## Environment

- Browser: Chrome (primary), Firefox (secondary)
- Viewport: 1280x720
- No backend API — frontend-only demo app
