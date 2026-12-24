# THE URBAN PLATE — Bootstrap 5 Restaurant Website

A clean, responsive restaurant website built with **HTML5**, **CSS3**, and **Bootstrap 5.3** as part of the academic assignment *"Use Bootstrap to Build a Website"*.

---

## Project Overview

**THE URBAN PLATE** is a frontend-only website showcasing a contemporary independent restaurant. It combines an editorial warm-ivory and terracotta visual identity with genuine, idiomatic Bootstrap 5 layout, components, utilities, and JavaScript interactions.

> **Important Note:** This website is a **frontend demonstration only**. All menu prices, contact details, promotional offers, and social links are fictional samples. There is no backend server, database, payment processing, or real email/order delivery.

---

## Project Objective

Demonstrate practical understanding and application of Bootstrap 5 fundamentals, including:

- Responsive navigation bar with mobile collapse toggle.
- Container, row, and column responsive grid layouts.
- Structured semantic content sections.
- Equal-height Bootstrap card components.
- Bootstrap button variants and states.
- Validated Bootstrap form controls.
- Utility classes for spacing, alignment, display, flex, and typography.
- Responsive dark Bootstrap footer.
- Bootstrap JavaScript components (Collapse, Toast, Modal).

---

## Technologies Used

- **HTML5** — Semantic document structure, accessible landmarks, and native form inputs.
- **CSS3** — Minimal custom stylesheet (`css/style.css`) extending Bootstrap 5 with CSS variables, typography, subtle hover transitions, and reduced-motion support.
- **Bootstrap 5.3.3** — Loaded via official jsDelivr CDN with Subresource Integrity (SRI) hashes.
- **Bootstrap Icons 1.11.3** — Loaded via official jsDelivr CDN with SRI hash.
- **Google Fonts** — *Playfair Display* and *DM Sans* (with web-safe font fallbacks).
- **Vanilla JavaScript** — Lightweight client-side interactions (`js/script.js`), no frameworks or jQuery.

---

## Website Features

- **Responsive Sticky Navbar** — Collapses smoothly into a mobile hamburger drawer and closes automatically after selecting a link.
- **Hero Section** — Editorial heading (*"Good Food. Great Moments."*), supporting copy, *Explore Menu* and *Book a Table* CTAs, and bespoke food photography.
- **About Section ("Our Story")** — Two-column desktop layout introducing the restaurant's food philosophy and inviting dining atmosphere.
- **Menu Section ("Explore Our Menu")** — Six equal-height Bootstrap cards in a `1 / 2 / 3` responsive column grid with prices in Indian Rupees (`₹`):
  - Margherita Pizza (`₹349`)
  - Classic Burger (`₹289`)
  - Creamy Alfredo Pasta (`₹379`)
  - Paneer Tikka (`₹329`)
  - Chocolate Brownie (`₹229`)
  - Fresh Garden Salad (`₹249`)
- **Interactive Demo Selection & Toast** — Clicking **Order Now** updates an inline demo selection bar and displays a Bootstrap Toast clarifying that no real order is submitted.
- **Special Offers ("Something Special for You")** — Two distinct promotional cards (*Weekend Special* and *Special Combo Offer*) with shortcut buttons that pre-fill the contact form.
- **Table Reservation Preview Modal** — Bootstrap Modal triggered by *Book a Table* buttons with client-side validation and demo preview feedback.
- **Contact Section ("Let's Connect")** — Fictional contact information alongside a validated Bootstrap contact form (Full Name, Email, optional Phone, Subject dropdown, Message, demo acknowledgment checkbox) displaying inline confirmation on valid submit.
- **Responsive Footer** — Multi-column dark footer with branding, quick links, sample contact info, sample social links, and dynamic copyright year.

---

## Project Structure

```text
website_by_bootstrap/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── hero-dining.jpg
│       ├── about-interior.jpg
│       ├── menu-margherita-pizza.jpg
│       ├── menu-classic-burger.jpg
│       ├── menu-alfredo-pasta.jpg
│       ├── menu-paneer-tikka.jpg
│       ├── menu-chocolate-brownie.jpg
│       └── menu-garden-salad.jpg
├── README.md
└── .gitignore
```

---

## Bootstrap Components Demonstrated

| Requirement | Implementation in Project |
|---|---|
| Navbar | `navbar`, `navbar-expand-lg`, `navbar-toggler`, `navbar-collapse`, `sticky-top` |
| Grid System | `container`, `row`, `col-lg-*`, `col-md-*`, `row-cols-1 row-cols-md-2 row-cols-lg-3`, `g-4` |
| Content Areas | Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` |
| Cards | 6 menu cards + 2 offer cards using `card`, `h-100`, `card-img-top`, `card-body`, `card-title`, `card-text` |
| Buttons | `btn`, `btn-brand`, `btn-outline-brand`, `btn-outline-secondary`, `btn-sm`, `btn-lg` (using Bootstrap 5.3 `--bs-btn-*` tokens) |
| Forms | `form-label`, `form-control`, `form-select`, `form-check`, `invalid-feedback`, `needs-validation` |
| Utility Classes | Spacing (`py-*`, `mb-*`, `g-*`), flex (`d-flex`, `flex-column`, `mt-auto`, `align-items-center`, `justify-content-between`), display (`d-none`, `d-grid`) |
| JavaScript Components | Bootstrap `Collapse` (navbar), `Toast` (menu selection feedback), `Modal` (table booking preview) |
| Feedback Components | `alert alert-success`, `badge`, `toast` |
| Footer | `bg-dark text-white`, `container`, `row`, `col-*`, `py-5`, `border-top/bottom` |

---

## Responsive Design Details

The layout adapts seamlessly across mobile, tablet, and desktop breakpoints:

- **360px – 575px (Mobile):** Single-column menu grid, stacked hero (image above copy), collapsible navbar drawer, full-width primary CTAs.
- **576px – 767px (Large Mobile):** Two-column value highlights and form rows, comfortable padding.
- **768px – 991px (Tablet):** Two-column menu grid (`row-cols-md-2`) and side-by-side special offer cards (`col-md-6`).
- **992px – 1440px+ (Desktop):** Expanded horizontal navbar, two-column hero/about compositions, three-column menu grid (`row-cols-lg-3`).

---

## How to Run Locally

No build tools, package managers, or backend services are required.

**Option 1 — Open directly**
1. Open `index.html` in any modern web browser.

**Option 2 — Run with a lightweight local server (recommended)**
- Using Python:
  ```bash
  python -m http.server 8080
  ```
  Then visit `http://localhost:8080`.
- Or use the **Live Server** extension in VS Code.

---

## Known Limitations

- **Frontend-only interactions:** Order selection, table reservation previews, and contact form submissions run exclusively in the browser. No real order, reservation, or email is transmitted.
- **Placeholder contact info & social links:** Address, phone number, email (`hello@urbanplate.example`), and social links are fictional samples for academic demonstration.
- **External CDN dependency:** Bootstrap CSS/JS, Bootstrap Icons, and Google Fonts load from CDNs; an internet connection is needed for full framework styling and icon glyphs (all food photography is bundled locally in `assets/images/`).

---

## Academic Project Information

- **Assignment:** Use Bootstrap to Build a Website
- **Project Title:** THE URBAN PLATE — Restaurant Website
- **Stack:** HTML5, CSS3, Bootstrap 5.3, Vanilla JavaScript
