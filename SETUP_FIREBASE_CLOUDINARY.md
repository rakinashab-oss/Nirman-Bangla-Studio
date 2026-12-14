# Nirman Bangla Studio — Free-Tier Deployment Guide (Firebase + GitHub + Cloudflare/Vercel)

This guide explains how to connect the Admin Dashboard and Public Website to **Firebase (Spark Free)** and deploy for free on **GitHub Free + Cloudflare Pages (or Vercel Hobby Free)** — with **no credit card or external image hosting account required**.

---

## 1. Firebase Setup (Authentication & Cloud Firestore)

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (Spark / Free Plan).
2. **Enable Authentication**:
   - Go to **Build → Authentication → Sign-in method**.
   - Enable **Email/Password** (keep public registration disabled; create admin users manually in the Users tab).
   - Add your first Admin user under **Authentication → Users → Add user** and copy their **User UID**.
3. **Create Cloud Firestore**:
   - Go to **Build → Firestore Database → Create database** (choose a nearby region, e.g. `asia-south1`).
   - Create a collection named `admins`.
   - Add a document with **Document ID = `<Your Admin User UID>`** and fields:
     - `email` (string): your admin email
     - `name` (string): `"Studio Admin"`
     - `role` (string): `"admin"`
     - `active` (boolean): `true`
4. **Deploy Security Rules**:
   - Copy the contents of [`firestore.rules`](firestore.rules) into **Firestore Database → Rules** and click **Publish**.
5. **Add Web App Config**:
   - Go to **Project Settings → Your apps → Add Web App (`</>`)**.
   - Copy the `firebaseConfig` object and paste it into [`assets/js/firebase/config.js`](assets/js/firebase/config.js).

---

## 2. Image Uploads (Zero-Account Built-in Compression)

- Uploaded images in the Admin Dashboard are automatically resized (max 1200px) and compressed in the browser (WebP/JPEG) and stored directly in Firestore, or you can paste any external/GitHub image URL.
- **Note:** Firestore has a 1 MB limit per document, so keep project galleries to ~3–5 uploaded images per project.

---

## 3. Free Deployment (GitHub Free + Cloudflare Pages / Vercel Hobby)

1. Push this repository to a **GitHub Free** repository.
2. Connect the repository to **Cloudflare Pages** (Build command: blank, Output directory: `/`) or **Vercel Hobby (Free)**.
3. Add your live domain (e.g., `nirman-bangla-studio.pages.dev` or your custom domain) to **Firebase Console → Authentication → Settings → Authorized domains**.
