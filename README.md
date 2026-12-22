# Stillroom

Stillroom is a responsive storefront concept for small-batch home objects, ceramics and textiles. It is a front-end demo: products, bag contents and orders are saved in the browser, and checkout simulates a payment without collecting or processing real payment details.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build:

```sh
npm run build
npm run preview
```

## Try the experience

- Browse and search the collection; filter by category and sort by price or name.
- Open a product to browse images, choose a finish, check stock and add it to your bag.
- Adjust quantities, try the empty bag, and proceed to a pretend checkout.
- In checkout, use **Try the payment-failed state instead** to see a recoverable error; turn it off to complete a demo order.
- After checkout, use the confirmation timeline to see order progress.
- Open **Maker's desk** in the footer to add a product and advance orders through their statuses.

Demo data is stored in local storage under `stillroom-products`, `stillroom-cart` and `stillroom-orders`. Clear those keys in browser storage to reset the demo.

## Design and AI note

The visual brief and desktop/mobile screen sketches are in [DESIGN.md](./DESIGN.md). A submission checklist, editable design/AI note and GitHub/Vercel publishing instructions are in [SUBMISSION.md](./SUBMISSION.md). Product photography is loaded from Unsplash image URLs; check usage and replace it with a consistent, properly licensed image set before a real launch.

## What I would improve next

Connect products and orders to a real service, add secure authentication and authorization to the owner view, validate inventory on the server, and integrate a payment provider in a compliant hosted checkout. I would also replace the remote demo photography with a cohesive licensed shoot, test with keyboard and screen-reader users, and add automated end-to-end coverage across the checkout and inventory flows.
