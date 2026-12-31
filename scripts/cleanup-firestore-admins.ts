import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { initializeApp, cert, applicationDefault, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

dotenv.config({ path: '.env.local' });
dotenv.config();

const PROJECT_ID = 'ai-studio-applet-webapp-25985';
const DATABASE_ID = 'ai-studio-preciouswishes-0e845a06-c331-4128-a02a-91829b9f9a5c';
const COLLECTION_NAME = 'admin_users';

function initAdminApp() {
  if (getApps().length > 0) return getApps()[0];

  const jsonEnv = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const pathEnv = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (jsonEnv) {
    const parsed = JSON.parse(jsonEnv);
    return initializeApp({ credential: cert(parsed), projectId: PROJECT_ID });
  }

  if (pathEnv) {
    const resolved = path.resolve(pathEnv);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Service account file not found at: ${resolved}`);
    }
    const parsed = JSON.parse(fs.readFileSync(resolved, 'utf8'));
    return initializeApp({ credential: cert(parsed), projectId: PROJECT_ID });
  }

  return initializeApp({ credential: applicationDefault(), projectId: PROJECT_ID });
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const app = initAdminApp();
  const db = getFirestore(app, DATABASE_ID);

  const colRef = db.collection(COLLECTION_NAME);
  const snap = await colRef.get();

  if (snap.empty) {
    console.log(`Collection "${COLLECTION_NAME}" is already empty. Nothing to delete.`);
    return;
  }

  console.log(`Found ${snap.size} document(s) in Firestore "${COLLECTION_NAME}" (database: ${DATABASE_ID}).`);

  const batch = db.batch();
  let deletedCount = 0;

  for (const docSnap of snap.docs) {
    const data = docSnap.data() || {};
    const fields = Object.keys(data);
    console.log(` - ${docSnap.id} (fields: ${fields.join(', ') || 'none'})`);

    if (!dryRun) {
      // First clear any plaintext password fields explicitly, then delete the legacy account document.
      const clears: Record<string, any> = {};
      for (const field of ['password', 'passwordHash', 'pass', 'secret', 'token']) {
        if (field in data) {
          clears[field] = FieldValue.delete();
        }
      }
      if (Object.keys(clears).length > 0) {
        batch.update(docSnap.ref, clears);
      }
      batch.delete(docSnap.ref);
      deletedCount++;
    }
  }

  if (dryRun) {
    console.log('\nDry run complete. Re-run without --dry-run to permanently delete these legacy documents.');
    return;
  }

  await batch.commit();
  console.log(`\nDeleted ${deletedCount} legacy admin document(s) and scrubbed all password fields from "${COLLECTION_NAME}".`);
}

main().catch((err) => {
  console.error('Cleanup failed:', err?.message || err);
  console.error('\nProvide Firebase Admin credentials via one of:');
  console.error('  GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json');
  console.error('  FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/service-account.json');
  console.error('  FIREBASE_SERVICE_ACCOUNT_JSON=\'{...}\'');
  process.exit(1);
});
