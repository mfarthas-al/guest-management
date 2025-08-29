import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import GuestsList from './pages/GuestsList';
import AddGuest from './pages/AddGuest';
import GuestDetail from './pages/GuestDetail';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/guests" replace />} />
        <Route path="/guests" element={<GuestsList />} />
        <Route path="/guests/new" element={<AddGuest />} />
        <Route path="/guests/:id" element={<GuestDetail />} />
      </Route>
    </Routes>
  );
}