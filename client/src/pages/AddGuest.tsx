import { useNavigate } from 'react-router-dom';
import GuestForm from '../components/GuestForm';
import { createGuest } from '../api/guests';
import type { GuestCreate } from '../types';

export default function AddGuest() {
  const navigate = useNavigate();

  async function onSubmit(data: GuestCreate) {
    await createGuest(data);
    navigate('/guests');
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Add New Guest</h1>
      <GuestForm onSubmit={onSubmit} submitLabel="Create" />
    </div>
  );
}