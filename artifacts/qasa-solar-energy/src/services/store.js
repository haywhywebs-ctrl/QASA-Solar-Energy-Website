import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, db } from "@/services/firebase";
import { authorizedAdminUid } from "@/config/admin";

export const demoData = {
  products: [
    {
      id: "spg-500-eco",
      name: "QASA SPG-500 Eco",
      price: 150000,
      previousPrice: null,
      discount: null,
      category: "Home Backup",
      description: "A dependable compact power station for everyday essentials, designed for quiet home backup.",
      stockQuantity: 12,
      stockStatus: "In stock",
      featured: true,
      promotion: false,
      installmentAvailable: false,
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85",
      gallery: [],
      specs: [
        "Comes with 2 Solar Panels 300watts",
        "AC Charger: AC IN 230V 50Hz, DC OUT 15V/3.0A",
        "Charging Current: ≤DC3.0A",
        "Charging Time: 10~12 hrs",
        "USB Output: 5V x2, 15W (max.20W)",
        "DC Output: 12V x4, 72W (max.80W)",
        "AC Output: 230V x2, 300W (max.330W)",
        "Battery: 12V30Ah x1",
        "LED Bulb: 12V3W x2",
        "Inverter Capacity: 300W",
      ],
    },
    {
      id: "spg-500va",
      name: "QASA SPG-500VA",
      price: 300000,
      previousPrice: null,
      discount: null,
      category: "Home Backup",
      description: "A practical solar backup system for households needing more capacity and longer runtime.",
      stockQuantity: 7,
      stockStatus: "In stock",
      featured: true,
      promotion: true,
      installmentAvailable: true,
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=85",
      gallery: [],
      specs: [
        "Comes with 4 Solar panels 500watts",
        "Inverter Capacity: 300W",
        "Battery Capacity: 100Ah",
        "Output: 12V DC, 5V DC",
        "AC Charging Current: 8-15A",
      ],
    },
    {
      id: "spg-800-plus",
      name: "QASA SPG-800+",
      price: 550000,
      previousPrice: null,
      discount: null,
      category: "Heavy Duty",
      description: "A higher-capacity pure sine wave setup made for demanding home and small business loads.",
      stockQuantity: 4,
      stockStatus: "Low stock",
      featured: true,
      promotion: false,
      installmentAvailable: true,
      image: "https://images.unsplash.com/photo-1545208942-e2c8f9a3f5a4?auto=format&fit=crop&w=1000&q=85",
      gallery: [],
      specs: [
        "Comes with 5 Solar panels 800watts",
        "Inverter Capacity: 600W",
        "Output Wave Form: Pure Sine Wave",
        "Input Voltage: 12V DC,145V-275V AC",
        "Output Voltage: 230V AC,12V DC,5V DC",
        "AC Charging Current: 8-15A",
        "Battery: 12V, 200Ah x2",
      ],
    },
    {
      id: "spg-1000va",
      name: "QASA SPG-1000VA",
      price: null,
      previousPrice: null,
      discount: null,
      category: "Heavy Duty",
      description: "Our next step in high-capacity backup. Contact QASA for current availability and configuration.",
      stockQuantity: 0,
      stockStatus: "Enquire for availability",
      featured: false,
      promotion: false,
      installmentAvailable: false,
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=85",
      gallery: [],
      specs: [],
    },
  ],
  categories: [
    { id: "home-backup", name: "Home Backup", description: "Quiet, practical power for the essentials at home.", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=85", enabled: true, order: 1 },
    { id: "heavy-duty", name: "Heavy Duty", description: "More capacity for larger homes and small businesses.", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=85", enabled: true, order: 2 },
    { id: "solar-panels", name: "Solar Panels", description: "Build the right solar setup for your space.", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=85", enabled: true, order: 3 },
  ],
  settings: {
    contact: {
      whatsapp: "",
      phone: "",
      email: "",
      address: "Adekunle Fajuyi Way, Ikeja GRA, Ikeja 101233, Lagos, Nigeria",
      openingHours: "",
      text: "Tell us what you need to keep running. We’ll help you find the right fit.",
    },
    delivery: {
      title: "Delivery that keeps moving",
      text: "Orders may arrive within 24, 48, or 72 hours depending on location and distance.",
      enabled: true,
    },
    installation: {
      title: "Installation by engineers",
      text: "Installation availability and engineer support can be arranged for your order.",
      enabled: true,
    },
    business: {
      title: "Power that stays with you",
      text: "QASA Solar Energy makes dependable backup power more accessible for homes and businesses across Nigeria.",
      enabled: true,
    },
    payment: {
      cashText: "Cash payment instructions can be configured by the administrator.",
      installmentText: "Installment / Easy Buy information can be configured by the administrator.",
      bankName: "",
      accountName: "",
      accountNumber: "",
      depositAmount: "",
    },
  },
  socialMedia: [
    { id: "facebook", platform: "Facebook", url: "https://www.facebook.com/profile.php?id=61577673615716", enabled: true, order: 1 },
    { id: "whatsapp", platform: "WhatsApp", url: "702 595 0827", enabled: true, order: 2 },
  ],
};

const LOCAL_PREFIX = "qasa-preview";

function localKey(collectionName) {
  return `${LOCAL_PREFIX}:${collectionName}`;
}

export function getLocalCollection(collectionName) {
  try {
    const saved = localStorage.getItem(localKey(collectionName));
    return saved ? JSON.parse(saved) : demoData[collectionName] || [];
  } catch {
    return demoData[collectionName] || [];
  }
}

export function saveLocalCollection(collectionName, value) {
  localStorage.setItem(localKey(collectionName), JSON.stringify(value));
  return value;
}

export function getLocalSettings() {
  try {
    const saved = localStorage.getItem(localKey("settings"));
    return saved ? JSON.parse(saved) : demoData.settings;
  } catch {
    return demoData.settings;
  }
}

export async function saveSettings(payload) {
  if (!db) {
    saveLocalCollection("settings", payload);
    return;
  }
  await setDoc(doc(db, "settings", "site"), { ...payload, updatedAt: serverTimestamp() }, { merge: true });
}

export function subscribeSettings(onValue, onError) {
  if (!db) {
    onValue(getLocalSettings());
    return () => {};
  }
  return onSnapshot(
    doc(db, "settings", "site"),
    (snapshot) => {
      const remote = snapshot.exists() ? snapshot.data() : {};
      const merged = Object.fromEntries(Object.entries(demoData.settings).map(([key, value]) => [
        key,
        { ...value, ...(remote[key] || {}) },
      ]));
      onValue(merged);
    },
    onError,
  );
}

export function subscribeCollection(collectionName, onValue, onError) {
  if (!db) {
    onValue(getLocalCollection(collectionName));
    return () => {};
  }
  const reference = collection(db, collectionName);
  const ordered = ["products", "categories", "socialMedia", "promotions", "sliders"].includes(collectionName)
    ? query(reference, orderBy("order", "asc"))
    : reference;
  return onSnapshot(
    ordered,
    (snapshot) => onValue(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))),
    onError,
  );
}

export async function createCustomerRecord(collectionName, payload) {
  const record = { ...payload, createdAt: new Date().toISOString() };
  if (!db) {
    const next = [{ id: `${collectionName}-${Date.now()}`, ...record }, ...getLocalCollection(collectionName)];
    saveLocalCollection(collectionName, next);
    return next[0];
  }
  const created = await addDoc(collection(db, collectionName), { ...record, createdAt: serverTimestamp() });
  return { id: created.id, ...record };
}

export async function saveAdminRecord(collectionName, id, payload) {
  if (!db) {
    if (collectionName === "settings") {
      saveLocalCollection("settings", { ...getLocalSettings(), ...payload });
      return "site";
    }
    const current = getLocalCollection(collectionName);
    const next = id
      ? current.map((item) => (item.id === id ? { ...item, ...payload } : item))
      : [{ id: `${collectionName}-${Date.now()}`, ...payload }, ...current];
    saveLocalCollection(collectionName, next);
    return id || next[0].id;
  }
  const reference = id ? doc(db, collectionName, id) : doc(collection(db, collectionName));
  await setDoc(reference, { ...payload, updatedAt: serverTimestamp() }, { merge: true });
  return reference.id;
}

export async function removeAdminRecord(collectionName, id) {
  if (!db) {
    saveLocalCollection(collectionName, getLocalCollection(collectionName).filter((item) => item.id !== id));
    return;
  }
  await deleteDoc(doc(db, collectionName, id));
}

export async function updateCustomerRecord(collectionName, id, payload) {
  if (!db) {
    saveLocalCollection(collectionName, getLocalCollection(collectionName).map((item) => item.id === id ? { ...item, ...payload } : item));
    return;
  }
  await updateDoc(doc(db, collectionName, id), payload);
}

export async function signInAdmin(email, password) {
  if (!auth) throw new Error("Firebase is not configured. Add the VITE_FIREBASE_* values first.");
  await setPersistence(auth, browserLocalPersistence);
  const credential = await signInWithEmailAndPassword(auth, email, password);
  if (authorizedAdminUid && credential.user.uid !== authorizedAdminUid) {
    await signOut(auth);
    throw new Error("This account is not authorized to access the QASA dashboard.");
  }
  return credential.user;
}

export function watchAdmin(onUser) {
  if (!auth) {
    onUser(null);
    return () => {};
  }
  return onAuthStateChanged(auth, (user) => {
    if (!user || (authorizedAdminUid && user.uid !== authorizedAdminUid)) {
      onUser(null);
      return;
    }
    onUser(user);
  });
}

export function signOutAdmin() {
  return auth ? signOut(auth) : Promise.resolve();
}