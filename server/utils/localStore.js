import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'clinic-store.json');

const EMPTY_STORE = {
  appointments: [],
  contacts: [],
  onlineConsultations: [],
};

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(EMPTY_STORE, null, 2), { mode: 0o600 });
  }
}

function readStore() {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      onlineConsultations: Array.isArray(parsed.onlineConsultations)
        ? parsed.onlineConsultations
        : [],
    };
  } catch {
    return { ...EMPTY_STORE };
  }
}

function writeStore(nextState) {
  ensureStore();
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(nextState, null, 2), { mode: 0o600 });
  fs.renameSync(tmpPath, STORE_PATH);
}

export function saveLocalRecord(collection, record) {
  const store = readStore();
  if (!Array.isArray(store[collection])) {
    throw new Error(`Invalid collection: ${collection}`);
  }
  const timestamp = new Date().toISOString();
  const doc = {
    ...record,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  store[collection].unshift(doc);
  writeStore(store);
  return doc;
}

export function findLocalAppointment(referenceCode, mobile) {
  const store = readStore();
  return (
    store.appointments.find(
      (item) =>
        item.referenceCode.toUpperCase() === referenceCode.toUpperCase() &&
        item.mobile === mobile
    ) || null
  );
}
