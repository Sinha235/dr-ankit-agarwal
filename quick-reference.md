# 🎨 Garekars MD Skin Clinic — Design System Cheat Sheet

Quick reference of everything I extracted from the live site. Use alongside the main Codex prompt.

## 🎨 Colors
| Token | Hex | Use |
|---|---|---|
| `gold-primary` | `#aa8453` | Main brand — prices, dots, accents, subtitle text |
| `gold-hover` | `#ab8a62` | `.butn-dark` background |
| `gold-dark` | `#8e6d45` | Phone numbers |
| `gold-light` | `#e4a853` | Hover variants |
| `gold-tint` | `#bb925a` | Form submit button |
| `cream-bg` | `#f8f5f0` | Cards, booking box, pricing cards |
| `cream-border` | `#f1eeeb` | Facility card border |
| `border-light` | `#ececec` | Dividers, form fields |
| `bg-white` | `#ffffff` | Page base |
| `charcoal` | `#272727` | Dark sections, button hover |
| `charcoal-footer` | `#222` | Footer, pricing/news bg |
| `text-primary` | `#222` | Headings, body |
| `text-secondary` | `#666` | Subtitles, labels |
| `text-muted` | `#adadad` | Footer links |

## ✏️ Typography
- **Headings & prices**: `Gilda Display` 400 (serif, editorial luxury)
- **Labels, nav, buttons**: `Barlow Condensed` 400 (uppercase, letter-spacing 3-6px)
- **Body**: `Barlow` 400/500

## 📐 Sizes
- Hero h1: **55px** Gilda, letter-spacing 15px, uppercase
- Section title: **35px** Gilda
- Service h4: **32px** Gilda
- Card h5: **24px** Gilda
- Body / subtitle / label: **15px** Barlow or Barlow Condensed
- Price: **40px** Gilda, gold

## 📏 Spacing
- Section padding: **120px** vertical
- Container: **1200px** max
- Card padding: **30-40px**
- Grid gap: **30px**

## 🎬 Key Animations
- Scroll reveal: `animate-box` + jQuery Waypoints → `fadeInUp` (1s, both)
- Hero caption stagger: delays `0.4s, 0.6s, 0.8s`
- Pulse: reservation icon `pulse 2s infinite`
- Image hover: `transform: scale(1.05)` 0.5s
- Card overlay slide-up: `bottom: -60px → 0` 0.3s
- Button hover: `::after` slide-in from left
- News card: `cubic-bezier(0.3, 0.58, 0.55, 1)` 0.2s
- Mega menu: `translateY(20px) → 0` + opacity 0.3s

## 🧩 Page Sections (order)
1. Preloader
2. Navbar (absolute → fixed white on scroll)
3. Side reservation bar (left, vertical text, pulse icon)
4. Hero slider (100vh, fade, gold dots)
5. About + stats
6. Explore Services carousel
7. Facilities grid (icon cards)
8. Services alternating image+text rows
9. Booking box (cream, gold CTA)
10. Testimonials carousel
11. Pricing (dark bg, cream cards, gold prices)
12. News (dark bg, cream content overlay)
13. Instagram grid
14. Footer (charcoal, 4 columns, gold bullets)
15. Back-to-top button

## 📚 Libraries
- jQuery 3.6, Bootstrap 5 (grid only)
- Owl Carousel 2, jQuery Waypoints
- Stellar.js, Magnific Popup
- Smooth Scroll, Themify + Flaticon icons

## 🔘 Button System
- **`.butn-dark`**: gold `#ab8a62` bg → dark `#222` on hover (::after slide)
- **`.butn-light`**: transparent bg + 1px white border → white fill on hover
- Both: Barlow Condensed 15px, uppercase, letter-spacing 3px, padding 13px 22px
