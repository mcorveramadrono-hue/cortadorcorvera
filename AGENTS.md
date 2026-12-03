# Project rules

- Card payments use Stripe hosted Checkout (redirect via `create-checkout` returning `url`), not the embedded iframe — the embedded dialog broke on Link verification, mobile and 3D Secure.
- The cart is cleared only after `verify-stripe-session` confirms payment, so cancelled card payments keep the customer's basket.
- Local ham-cutting pages use the existing city route and matching sitemap entries; structured data describes service coverage, not unverified local offices.
- Product names are the lookup keys for server-side prices (`supabase/functions/_shared/product-catalog.ts`, free-shipping lists in `create-checkout`): when renaming a product, add the new name there, keep the old one as an alias, and redeploy — saved carts still send the old name.
