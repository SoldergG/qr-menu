# QR Menu — Digital Restaurant Menu System

A clean, mobile-first digital menu system for restaurants built with **Next.js 15** and **Tailwind CSS v4**. Customers scan a QR code and instantly see the menu — no app, no login, no friction. Includes a full demo menu for a traditional Portuguese *tasca*.

## Features

- **QR Code landing page** — auto-generates a QR code pointing to `/menu`
- **Full digital menu** — 25+ items across 6 categories
- **Category tabs** — quick navigation between Entradas, Principais, Peixe, Petiscos, Sobremesas, Bebidas
- **Search** — real-time search across all items and descriptions
- **Item badges** — New, Popular, Vegan, Spicy
- **Allergen info** — displayed under each item
- **WiFi info card** — shows network and password at the bottom
- **Mobile-first design** — warm earthy colours, clean typography, optimised for phones
- **No backend required** — static data, easy to customise

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 15](https://nextjs.org) App Router |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| QR Code | [qrcode](https://github.com/soldair/node-qrcode) |
| Fonts | Geist Sans via `next/font` |

## Project Structure

```
qr-menu/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing page with QR code
│   │   ├── menu/
│   │   │   └── page.tsx            # Full menu with tabs and search
│   │   └── globals.css             # Design tokens + earthy palette
│   ├── components/
│   │   └── MenuItemCard.tsx        # Single menu item card
│   └── lib/
│       └── menu-data.ts            # Restaurant info, categories, all menu items
└── package.json
```

## Getting Started

```bash
git clone https://github.com/SoldergG/qr-menu.git
cd qr-menu
npm install
npm run dev
```

- Open [http://localhost:3000](http://localhost:3000) — QR code landing page
- Open [http://localhost:3000/menu](http://localhost:3000/menu) — full menu

## Customising the Menu

Edit `src/lib/menu-data.ts`:

### Restaurant Info
```ts
export const RESTAURANT = {
  name: "Your Restaurant",
  tagline: "Your tagline",
  address: "Rua X, Lisboa",
  phone: "+351 ...",
  hours: "Mon–Sun: 12:00–23:00",
  wifi: "your-wifi-name",
  wifiPassword: "password",
  logo: "🍕",
};
```

### Adding Menu Items
```ts
{
  id: "p6",
  name: "Pizza Margherita",
  description: "Classic tomato, mozzarella, basil",
  price: 12.50,
  category: "principais",           // must match a category id
  badges: ["popular", "vegan"],     // optional: new | popular | vegan | spicy
  allergens: ["gluten", "dairy"],   // optional
  image: "🍕",                      // emoji used as icon
}
```

### Adding Categories
```ts
{ id: "pizzas", name: "Pizzas", emoji: "🍕", description: "Wood-fired pizzas" }
```

## Deployment

Deploy to Vercel — zero config, no environment variables needed.

Once deployed, update the QR code URL in `src/app/page.tsx` if you want to hardcode your domain:

```ts
const url = "https://your-restaurant.vercel.app/menu";
```

Otherwise the QR code auto-generates from `window.location.origin`.

## Roadmap

- [ ] Supabase backend — manage menu from an admin panel without code changes
- [ ] Multiple restaurants / multi-tenant
- [ ] Order tracking (table number + order status)
- [ ] Multiple languages (PT/EN)
- [ ] Print-friendly PDF menu export

## License

MIT — use this for your restaurant, fork it, sell it.

---

Built by [Lucas Salvador](https://github.com/SoldergG) · Portugal
