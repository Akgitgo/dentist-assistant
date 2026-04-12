import { initializeApp, getApps } from "firebase/app";
import { getFirestore, addDoc, collection, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { uid, patientName, patientEmail, service, doctor, date, time, notes, price } = req.body;

  if (!uid || !service || !doctor || !date || !time) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const ref = await addDoc(collection(db, "appointments"), {
      uid,
      patientName,
      patientEmail,
      service,
      doctor,
      date,
      time,
      notes: notes || "",
      price: price || 0,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    res.status(200).json({ id: ref.id });
  } catch (err) {
    console.error("Schedule error:", err);
    res.status(500).json({ error: err.message });
  }
}
