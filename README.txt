NAMMA FRESH MART – WEBSITE + PWA

1. IMPORTANT: Open app.js and replace:
   const WHATSAPP_NUMBER = "91XXXXXXXXXX";
   with your WhatsApp number including India country code, digits only.
   Example format: 919876543210 (use your own number).

2. Check product prices in the `products` array in app.js before launch.
   Sample prices are placeholders, not live market prices.

3. Publish the whole folder to a static HTTPS host:
   - Cloudflare Pages (direct upload / Git integration), or
   - Netlify (deploy folder), or
   - GitHub Pages.
   PWA installation and service worker require HTTPS (localhost also works for testing).

4. Open the published HTTPS website in Chrome on Android.
   Use the Install App button if shown, or Chrome menu > Install app / Add to Home screen.

5. Test a sample order before sharing with customers.

CURRENT FEATURES
- Mobile responsive storefront
- Product search and categories
- Add/remove quantities and estimated cart total
- Customer details and delivery slot
- WhatsApp order message
- PWA manifest, icons and offline caching

IMPORTANT LIMITATIONS
- This starter does not include a secure server, customer accounts, live inventory,
  online payment gateway, automatic order database, or delivery tracking.
- Orders are sent to WhatsApp only after the customer presses Place order.
- Prices and stock must be updated manually in app.js.
- Obtain applicable food-business registration/licences and confirm local requirements.
