import { openDB } from 'idb';
import type { StudioSnapshot } from '../types';

const databaseName = 'warforge-civilization';
const storeName = 'studio';
const fallbackKey = 'warforge-studio-snapshot';

function openDatabase() {
  return openDB(databaseName, 1, {
    upgrade(database) {
      database.createObjectStore(storeName);
    },
  });
}

export async function loadSnapshot(): Promise<StudioSnapshot | null> {
  if (typeof indexedDB === 'undefined') {
    const value = localStorage.getItem(fallbackKey);
    return value ? (JSON.parse(value) as StudioSnapshot) : null;
  }
  const database = await openDatabase();
  const snapshot = await database.get(storeName, 'snapshot');
  return (snapshot as StudioSnapshot | undefined) ?? null;
}

export async function saveSnapshot(snapshot: StudioSnapshot): Promise<void> {
  if (typeof indexedDB === 'undefined') {
    localStorage.setItem(fallbackKey, JSON.stringify(snapshot));
    return;
  }
  const database = await openDatabase();
  await database.put(storeName, snapshot, 'snapshot');
}
