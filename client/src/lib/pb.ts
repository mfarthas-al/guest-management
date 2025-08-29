import PocketBase from 'pocketbase';

const baseUrl = import.meta.env.VITE_PB_URL || 'http://127.0.0.1:8090';
export const pb = new PocketBase(baseUrl);

// For dev: optional — log errors globally
pb.autoCancellation(false);