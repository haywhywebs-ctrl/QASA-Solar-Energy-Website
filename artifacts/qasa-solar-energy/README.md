# QASA Solar Energy

Responsive QASA Solar Energy storefront and protected administrator dashboard built with React, Vite, Firebase Authentication, Firestore, and Cloudinary browser uploads.

## Local preview

The site includes a preview mode using the supplied QASA catalog and local browser persistence when Firebase is not configured. This keeps the customer journey visible without inventing credentials or business contact details.

```bash
pnpm install
pnpm --filter @workspace/qasa-solar-energy run dev
```

## Connect Firebase and Cloudinary

1. Copy `.env.example` to `.env`.
2. Fill in the Firebase Web App values from the Firebase console.
3. Create the administrator user in Firebase Authentication and set `VITE_AUTHORIZED_ADMIN_UID` to that user's UID.
4. Create the Firestore database and deploy `firestore.rules` after replacing `REPLACE_WITH_AUTHORIZED_ADMIN_UID`.
5. Enable Email/Password sign-in in Firebase Authentication.
6. Create a Cloudinary unsigned upload preset and add its cloud name and preset to `.env`.

The admin dashboard only exposes native image/file browser controls (`input[type=file]`) and uploads selected files to Cloudinary. No image URL entry is used.

## Customer flows

- Search, filter, sort, and open the provided QASA products.
- Submit an order with a generated order reference.
- Submit a "Can't find your product?" inquiry.
- Send the complete order or inquiry contents to the configured WhatsApp number when one exists.

## Admin flows

Use `/admin` to sign in with the authorized Firebase account. In preview mode the dashboard can still be explored with local browser persistence, while a configured project uses Firestore and Firebase Authentication. Product, catalog, content, order, inquiry, and image settings are designed to be updated from the dashboard.