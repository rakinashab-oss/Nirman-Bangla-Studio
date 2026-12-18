/**
 * Nirman Bangla Studio — Cloud Firestore Data Access Layer
 * Modular CRUD & query helpers with metadata, sanitization, and pagination.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getFirebaseServices } from './config.js';

export function sanitizeText(val, maxLen = 5000) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

/* ---------------- GENERIC COLLECTION HELPERS ---------------- */
export async function fetchCollection(colName, { constraints = [], pageSize = 50, cursor = null } = {}) {
  const { db, configured } = getFirebaseServices();
  if (!configured) return { items: [], lastDoc: null, configured: false };

  const qParts = [...constraints];
  if (cursor) qParts.push(startAfter(cursor));
  if (pageSize) qParts.push(limit(pageSize));

  const q = query(collection(db, colName), ...qParts);
  const snap = await getDocs(q);
  const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  const lastDoc = snap.docs.length ? snap.docs[snap.docs.length - 1] : null;
  return { items, lastDoc, configured: true };
}

export async function fetchDocument(colName, docId) {
  const { db, configured } = getFirebaseServices();
  if (!configured) return null;
  const snap = await getDoc(doc(db, colName, docId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createRecord(colName, data, adminUid = '') {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');
  const payload = {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...(adminUid ? { createdBy: adminUid, updatedBy: adminUid } : {})
  };
  const ref = await addDoc(collection(db, colName), payload);
  return ref.id;
}

export async function setRecord(colName, docId, data, adminUid = '') {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');
  const payload = {
    ...data,
    updatedAt: serverTimestamp(),
    ...(adminUid ? { updatedBy: adminUid } : {})
  };
  await setDoc(doc(db, colName, docId), payload, { merge: true });
}

export async function updateRecord(colName, docId, data, adminUid = '') {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');
  const payload = {
    ...data,
    updatedAt: serverTimestamp(),
    ...(adminUid ? { updatedBy: adminUid } : {})
  };
  await updateDoc(doc(db, colName, docId), payload);
}

export async function deleteRecord(colName, docId) {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');
  await deleteDoc(doc(db, colName, docId));
}

/* ---------------- DOMAIN HELPERS ---------------- */
export async function submitPublicInquiry(formData) {
  const { db, configured } = getFirebaseServices();
  if (!configured) throw new Error('Firebase is not configured.');

  const payload = {
    fullName: sanitizeText(formData.fullName, 120),
    mobileNumber: sanitizeText(formData.mobileNumber, 30),
    email: sanitizeText(formData.email, 160),
    projectLocation: sanitizeText(formData.projectLocation, 200),
    requiredService: sanitizeText(formData.requiredService, 120),
    projectType: sanitizeText(formData.projectType, 100),
    estimatedBudget: sanitizeText(formData.estimatedBudget, 80),
    preferredDate: sanitizeText(formData.preferredDate, 30),
    projectDescription: sanitizeText(formData.projectDescription, 3000),
    status: 'new',
    createdAt: serverTimestamp()
  };

  const ref = await addDoc(collection(db, 'inquiries'), payload);
  return ref.id;
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.toDate === 'function') return ts.toDate().getTime();
  const ms = new Date(ts).getTime();
  return Number.isNaN(ms) ? 0 : ms;
}

export async function fetchPublishedProjects() {
  const res = await fetchCollection('projects', {
    constraints: [where('status', '==', 'published')],
    pageSize: 100
  });
  res.items.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  return res;
}

export async function fetchPublishedBlogs() {
  const res = await fetchCollection('blogs', {
    constraints: [where('status', '==', 'published')],
    pageSize: 100
  });
  res.items.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  return res;
}

export async function fetchEnabledServices() {
  const res = await fetchCollection('services', {
    constraints: [where('enabled', '==', true)],
    pageSize: 50
  });
  res.items.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  return res;
}

export async function fetchActiveTeamMembers() {
  const res = await fetchCollection('teamMembers', {
    constraints: [where('active', '==', true)],
    pageSize: 50
  });
  res.items.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  return res;
}

export async function fetchActiveInteriorProjects() {
  const res = await fetchCollection('interiorProjects', {
    constraints: [where('active', '==', true)],
    pageSize: 50
  });
  res.items.sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  return res;
}

export function formatTimestamp(ts) {
  if (!ts) return '—';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
