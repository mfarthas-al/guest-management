import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listGuests, deleteGuest } from '../api/guests';
import type { Guest } from '../types';
import SearchBar from '../components/SearchBar'; // <-- default import (matches export default)
import Spinner from '../components/Spinner';

export default function GuestsList() {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [data, setData] = useState<{ items: Guest[]; totalPages: number; totalItems: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ Explicitly typed handler prevents "any" inference
  const handleSearchChange = (value: string) => {
    setPage(1);
    setQ(value);
  };

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await listGuests({ page, perPage, q });
      setData({ items: res.items, totalPages: res.totalPages, totalItems: res.totalItems });
    } catch (err: any) {
      setError(err?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [page, q]);

  async function onDelete(id: string) {
    if (!confirm('Delete this guest?')) return;
    await deleteGuest(id);
    await load();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Guests</h1>
      </div>

      <div className="card p-4 flex items-center gap-3">
        <SearchBar value={q} onChange={handleSearchChange} />
        <div className="text-sm text-gray-500">{data ? `${data.totalItems} total` : ''}</div>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="table">
          <thead className="bg-gray-50">
            <tr>
              <th className="th px-4 py-3">Name</th>
              <th className="th px-4 py-3">Email</th>
              <th className="th px-4 py-3">Phone</th>
              <th className="th px-4 py-3">DOB</th>
              <th className="th px-4 py-3">Created</th>
              <th className="th px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={6}><Spinner /></td></tr>
            )}
            {error && !loading && (
              <tr><td colSpan={6} className="text-red-600 p-4">{error}</td></tr>
            )}
            {!loading && !error && data?.items?.length === 0 && (
              <tr><td colSpan={6} className="p-4 text-gray-500">No guests found.</td></tr>
            )}
            {data?.items?.map((g) => (
              <tr key={g.id} className="border-t">
                <td className="td px-4">{g.first_name} {g.last_name}</td>
                <td className="td px-4">{g.email}</td>
                <td className="td px-4">{g.phone || '—'}</td>
                <td className="td px-4">{g.date_of_birth?.substring(0,10) || '—'}</td>
                <td className="td px-4">{new Date(g.created).toLocaleString()}</td>
                <td className="td px-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link to={`/guests/${g.id}`} className="btn btn-outline">View / Edit</Link>
                    <button onClick={()=>onDelete(g.id)} className="btn btn-outline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">Page {page} of {data?.totalPages || 1}</div>
        <div className="flex items-center gap-2">
          <button className="btn btn-outline" onClick={()=> setPage((p)=> Math.max(1, p-1))} disabled={page <= 1}>Prev</button>
          <button className="btn btn-outline" onClick={()=> setPage((p)=> (data && page < data.totalPages ? p+1 : p))} disabled={!data || page >= (data.totalPages || 1)}>Next</button>
        </div>
      </div>
    </div>
  );
}