This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Status and handover (2026-11-30)

Customer website for Discount Me (Next.js 15, RTK Query). Runs on port 3001 against the API in `NEXT_PUBLIC_API_BASE_URL`.

Done in the last pass:
- Checkout sends only items, addresses, fulfilment type and payment method; prices, shipping and discounts come from the server. Delivery needs a map location; pickup and dine-in do not.
- `/payment-success` confirms a card payment with the `session_id` from Stripe; `/payment-cancel` keeps the cart.
- Session: access token plus refresh token in cookies (30 days), one silent refresh on a 401, guests are sent to `/sign-in?redirect=...`.
- Cart, order history (server pagination), order details, vouchers (`/coupon`), account settings and change password work against the current API.
- Uploaded images go through `components/ui/safe-image.tsx`, which shows a placeholder when a file cannot be loaded.
- Anything that depends on the browser (login state, cached requests) waits for `hooks/useMounted` so server and client HTML match.
- Placeholder copy, fake contact details and dead demo files are removed; layouts checked at 375, 768 and 1280 px.

Open:
- The Google Maps key has billing disabled: geocoding (store address text, address lookup) fails until billing is enabled on the key.
- Product images in the production data point at a bucket that answers 403 (placeholders are shown).
- `@types/react` is still v18 while React is 19.
- Google sign-in is not wired up (the next-auth route exists, the button does not).

End-to-end tests are outside the repo in `../.local-dev` (`npx playwright test --project=website`).
