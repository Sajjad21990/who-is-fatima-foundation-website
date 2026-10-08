import 'server-only';

import { initializeApp, getApps, cert, applicationDefault } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { getStorage } from "firebase-admin/storage";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

// Local development uses the ignored service account file. Deployments can
// continue to supply credentials through the existing environment variables.
function initializeAdminApp() {
  const credentialPath = resolve(process.cwd(), "firebase-admin-service-account.json");
  const credential = process.env.FIREBASE_ADMIN_PROJECT_ID
    ? cert({
        projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      })
    : existsSync(credentialPath)
      ? cert(JSON.parse(readFileSync(credentialPath, "utf8")))
      : applicationDefault();

  const firebaseAdminConfig = {
    credential,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  };

  return initializeApp(firebaseAdminConfig);
}

// App Hosting can use its assigned service account without a private key file.
const app = getApps()[0] ?? initializeAdminApp();

export const adminDb = getFirestore(app);
export const adminAuth = getAuth(app);
export const adminStorage = getStorage(app);
