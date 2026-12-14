/**
 * Nirman Bangla Studio — Firebase Configuration
 *
 * IMPORTANT SECURITY NOTE:
 * - Only put your public Firebase Web App configuration here (safe for frontend; protected by Firestore Security Rules).
 * - NEVER put Firebase Admin SDK service account private keys in this file.
 */

import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD2d55lS29FVrc4DKgWlb53zCsOvBURqVc',
  authDomain: 'nirman-bangla-studio-porfolio.firebaseapp.com',
  projectId: 'nirman-bangla-studio-porfolio',
  storageBucket: 'nirman-bangla-studio-porfolio.firebasestorage.app',
  messagingSenderId: '373627362918',
  appId: '1:373627362918:web:a43fac712546e740a217a7',
  measurementId: 'G-JZLGB24BSS'
};

export function isFirebaseConfigured() {
  return (
    Boolean(FIREBASE_CONFIG.apiKey) &&
    !FIREBASE_CONFIG.apiKey.startsWith('YOUR_') &&
    Boolean(FIREBASE_CONFIG.projectId) &&
    !FIREBASE_CONFIG.projectId.startsWith('YOUR_')
  );
}

let appInstance = null;
let authInstance = null;
let dbInstance = null;

export function getFirebaseServices() {
  if (!isFirebaseConfigured()) {
    return { app: null, auth: null, db: null, configured: false };
  }
  if (!appInstance) {
    appInstance = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    authInstance = getAuth(appInstance);
    dbInstance = getFirestore(appInstance);
  }
  return { app: appInstance, auth: authInstance, db: dbInstance, configured: true };
}
