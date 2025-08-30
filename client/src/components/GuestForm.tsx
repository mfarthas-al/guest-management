import { useState } from 'react';
import type { GuestCreate, Guest } from '../types';

export default function GuestForm({
  initial,
  onSubmit,
  submitLabel = 'Save',
}: {
  initial?: Partial<Guest>;
  onSubmit: (data: GuestCreate) => Promise<void> | void;
  submitLabel?: string;
}) {
  const [form, setForm] = useState<GuestCreate>({
    first_name: initial?.first_name || '',
    last_name: initial?.last_name || '',
    email: initial?.email || '',
    phone: initial?.phone || '',
    address: initial?.address || '',
    date_of_birth: initial?.date_of_birth?.substring(0, 10) || '',
    created: undefined as any, // not used on create; kept for typing clarity
  } as GuestCreate);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof GuestCreate>(key: K, value: GuestCreate[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!form.first_name || !form.last_name || !form.email) {
      setError('first_name, last_name, and email are required.');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        phone: form.phone?.trim() || '',
        address: form.address?.trim() || '',
        date_of_birth: form.date_of_birth || undefined,
      } as GuestCreate);
    } catch (err: any) {
      setError(err?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-red-700 text-sm">{error}</div>
      )}

      <div>
        <label className="label">First Name *</label>
        <input className="input" value={form.first_name} onChange={(e)=>update('first_name', e.target.value)} />
      </div>
      <div>
        <label className="label">Last Name *</label>
        <input className="input" value={form.last_name} onChange={(e)=>update('last_name', e.target.value)} />
      </div>
      <div>
        <label className="label">Email *</label>
        <input type="email" className="input" value={form.email} onChange={(e)=>update('email', e.target.value)} />
      </div>
      <div>
        <label className="label">Phone</label>
        <input className="input" value={form.phone || ''} onChange={(e)=>update('phone', e.target.value)} />
      </div>
      <div>
        <label className="label">Address</label>
        <textarea className="input" rows={3} value={form.address || ''} onChange={(e)=>update('address', e.target.value)} />
      </div>
      <div>
        <label className="label">Date of Birth</label>
        <input type="date" className="input" value={form.date_of_birth || ''} onChange={(e)=>update('date_of_birth', e.target.value)} />
      </div>

      <div className="flex items-center gap-3">
        <button disabled={loading} className="btn btn-primary" type="submit">
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}