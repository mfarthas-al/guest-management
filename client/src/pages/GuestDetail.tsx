import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import GuestForm from '../components/GuestForm';
import { getGuest, updateGuest, deleteGuest } from '../api/guests';
import type { Guest, GuestCreate } from '../types';
import Spinner from '../components/Spinner';

export default function GuestDetail() {
  const { id } = useParams();
  const [guest, setGuest] = useState<Guest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        if (!id) throw new Error('Missing id');
        const g = await getGuest(id);
        setGuest(g);
      } catch (err: any) {
        setError(err?.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function onSubmit(data: GuestCreate) {
    if (!id) return;
    await updateGuest(id, data);
    navigate('/guests');
  }

  async function onDelete() {
    if (!id) return;
    if (!confirm('Delete this guest?')) return;
    await deleteGuest(id);
    navigate('/guests');
  }

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!guest) return <div>Guest not found.</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Guest Details</h1>
        <button onClick={onDelete} className="btn btn-outline">Delete</button>
      </div>
      <GuestForm initial={guest} onSubmit={onSubmit} submitLabel="Update" />
    </div>
  );
}