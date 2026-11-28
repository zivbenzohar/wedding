// Firebase back end for the wedding planner: Google sign-in + Firestore.
// Only the two Google accounts listed in firestore.rules can read or write.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, onSnapshot, addDoc, setDoc, deleteDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const configured = firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith("PASTE");
const app = configured ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

// Shrink a photo so it fits inside a Firestore document (max ~1 MB).
async function imageToDataUrl(file, max = 1000, quality = 0.72) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", quality);
  } finally { URL.revokeObjectURL(url); }
}

window.__storeFactory = () => ({
  name: "firebase",
  staticSong: "salim.mp3",
  async init() {
    if (!configured) return { ok: false, note: "Almost there: firebase-config.js still needs your project's settings." };
    const user = await new Promise(r => { const off = onAuthStateChanged(auth, u => { off(); r(u); }); });
    if (!user) return { ok: false, needLogin: true, note: "This is our private planner. Sign in to open it." };
    try { await getDoc(doc(db, "settings", "main")); }
    catch { return { ok: false, signedIn: true, note: `${user.email} doesn't have access. Sign in with one of our two accounts.` }; }
    return { ok: true, canWrite: true, canUpload: true, canSong: false, canDownload: true, email: user.email };
  },
  login() { return signInWithPopup(auth, new GoogleAuthProvider()); },
  logout() { return signOut(auth); },
  watch(c, cb, err) { return onSnapshot(collection(db, c), s => cb(s.docs.map(d => ({ ...d.data(), id: d.id })), s.metadata.fromCache), err); },
  watchSettings(cb, err) { return onSnapshot(doc(db, "settings", "main"), s => cb(s.exists() ? { ...s.data() } : {}, s.metadata.fromCache), err); },
  add(c, data) { return addDoc(collection(db, c), data); },
  put(c, id, data) { return setDoc(doc(db, c, id), data); },
  remove(c, id) { return deleteDoc(doc(db, c, id)); },
  putSettings(data) { return setDoc(doc(db, "settings", "main"), data); },
  uploadImage(file) { return imageToDataUrl(file); },
  uploadAudio() { return Promise.reject(new Error("Put salim.mp3 in the site folder instead.")); },
  unupload() {},
  blobUrl(id) { return id; },
  download(filename, data) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: filename.endsWith(".csv") ? "text/csv" : "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    return Promise.resolve();
  }
});
