# Coffee Ninety Two — starter project

## Files
- `index.html`: public home page
- `menu.html`: QR table menu, cart, order creation and status tracking
- `owner.html`: email/password owner login and live order dashboard
- `firebase-config.js`: your Firebase web configuration
- `firestore.rules`: starter Firestore rules
- `api/`: reserved Vercel server functions (not needed for manual UPI reference workflow)

## 1. Firebase setup
1. Open https://console.firebase.google.com/ and create a project.
2. Add a Web App, then copy its config into `firebase-config.js`.
3. Authentication → Sign-in method → enable Email/Password.
4. Authentication → Users → Add user. Create the owner's email/password.
5. Firestore Database → Create database.
6. Firestore → Rules: paste `firestore.rules` and Publish.

IMPORTANT: These starter rules allow any visitor to create an order and any signed-in account to read/update orders. For production, restrict owner access to a specific owner UID and validate order fields/server-side totals. Do not use this ruleset for a public production launch.

## 2. Deploy to Vercel
Upload all files and folders to the existing GitHub repository `coffee-92-website`, preserving the paths. Push to GitHub; Vercel should redeploy automatically. If needed, set Framework Preset to Other and leave build command blank.

## 3. Set cafe UPI ID
In `menu.html`, replace `ADD-CAFE-UPI@BANK` with the cafe's real UPI ID. Add a genuine UPI QR image/payment link before sharing with customers. The current starter collects a transaction reference and requires the owner to verify it manually; it does not confirm payment automatically.

## 4. Table QR links
- https://coffee-92-cmnk.vercel.app/menu.html?table=1
- https://coffee-92-cmnk.vercel.app/menu.html?table=2
- https://coffee-92-cmnk.vercel.app/menu.html?table=3
- https://coffee-92-cmnk.vercel.app/menu.html?table=4

## 5. Before real cafe use
The included code is a working starter, not a production-hardened POS. Configure strict Firestore rules, owner-only authorization, server-side price validation, rate limiting, and payment verification. Sample menu items/prices must be replaced with the cafe-approved menu. UPI reference IDs are not proof of payment by themselves.
