/**
 * Nirman Bangla Studio — Admin Authentication & Authorization Guard
 * Verifies both Firebase Auth session AND Firestore `admins/{uid}` authorization.
 */

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  updateProfile,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getFirebaseServices, isFirebaseConfigured } from './config.js';

export async function requireAdminAuth() {
  if (!isFirebaseConfigured()) {
    window.location.replace('/admin/login.html?reason=unconfigured');
    return null;
  }

  const { auth, db } = getFirebaseServices();

  let timeoutId;
  let settled = false;

  const authCheckPromise = new Promise(resolve => {
    const unsubscribe = onAuthStateChanged(auth, async user => {
      unsubscribe();
      if (settled) return;
      if (!user) {
        settled = true;
        clearTimeout(timeoutId);
        window.location.replace('/admin/login.html');
        resolve(null);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', user.uid));
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        if (!adminSnap.exists() || adminSnap.data()?.active !== true) {
          await signOut(auth);
          window.location.replace('/admin/login.html?reason=unauthorized');
          resolve(null);
          return;
        }
        resolve({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || adminSnap.data()?.name || user.email,
          photoURL: user.photoURL || adminSnap.data()?.photoURL || '',
          role: adminSnap.data()?.role || 'admin',
          rawUser: user
        });
      } catch (err) {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        console.error('Admin verification failed:', err);
        window.location.replace('/admin/login.html?reason=error&msg=' + encodeURIComponent(err.code || err.message || 'unknown'));
        resolve(null);
      }
    });
  });

  const timeoutPromise = new Promise(resolve => {
    timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      window.location.replace('/admin/login.html?reason=timeout');
      resolve(null);
    }, 15000);
  });

  return Promise.race([authCheckPromise, timeoutPromise]);
}

export async function loginAdmin(email, password, remember = true) {
  const { auth, db, configured } = getFirebaseServices();
  if (!configured) {
    throw new Error('Firebase is not configured yet. Update assets/js/firebase/config.js first.');
  }

  await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
  const cred = await signInWithEmailAndPassword(auth, email, password);
  await cred.user.getIdToken(true);

  let adminSnap;
  try {
    adminSnap = await getDoc(doc(db, 'admins', cred.user.uid));
  } catch (err) {
    if (err?.code === 'permission-denied') {
      throw new Error(
        `Permission denied for UID: ${cred.user.uid}. Please verify Firestore Rules are published for the (default) database.`
      );
    }
    throw err;
  }

  if (!adminSnap.exists()) {
    await signOut(auth);
    throw new Error(
      `Access denied: No admin document found at admins/${cred.user.uid}. Check the Document ID in Firestore.`
    );
  }
  if (adminSnap.data()?.active !== true) {
    await signOut(auth);
    throw new Error(
      `Access denied: Admin document admins/${cred.user.uid} has active=${String(adminSnap.data()?.active)} (must be boolean true).`
    );
  }

  return cred.user;
}

export async function resetAdminPassword(email) {
  const { auth, configured } = getFirebaseServices();
  if (!configured) {
    throw new Error('Firebase is not configured yet.');
  }
  await sendPasswordResetEmail(auth, email);
}

export async function logoutAdmin() {
  const { auth, configured } = getFirebaseServices();
  if (configured && auth) {
    await signOut(auth);
  }
}

export async function updateAdminProfileInfo(displayName, photoURL) {
  const { auth, configured } = getFirebaseServices();
  if (!configured || !auth.currentUser) throw new Error('Not authenticated.');
  await updateProfile(auth.currentUser, { displayName, photoURL });
}

export async function changeAdminPassword(currentPassword, newPassword) {
  const { auth, configured } = getFirebaseServices();
  if (!configured || !auth.currentUser) throw new Error('Not authenticated.');
  const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
  await reauthenticateWithCredential(auth.currentUser, credential);
  await updatePassword(auth.currentUser, newPassword);
}
