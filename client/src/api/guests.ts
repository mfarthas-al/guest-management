import type { Guest, GuestCreate, GuestUpdate } from '../types';
import { pb } from '../lib/pb';

const collection = 'guests';

export async function listGuests({
  page = 1,
  perPage = 10,
  q = '',
}: { page?: number; perPage?: number; q?: string }) {
  const filter = q
    ? `first_name ~ "${q}" || last_name ~ "${q}" || email ~ "${q}"`
    : '';
  const res = await pb.collection(collection).getList<Guest>(page, perPage, {
    filter,
    sort: '-created',
  });
  return res; // {page, perPage, totalItems, totalPages, items}
}

export async function getGuest(id: string) {
  return pb.collection(collection).getOne<Guest>(id);
}

export async function createGuest(data: GuestCreate) {
  return pb.collection(collection).create<Guest>(data);
}

export async function updateGuest(id: string, data: GuestUpdate) {
  return pb.collection(collection).update<Guest>(id, data);
}

export async function deleteGuest(id: string) {
  return pb.collection(collection).delete(id);
}