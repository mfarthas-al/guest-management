import { Link, NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="bg-white border-b border-gray-200">
        <div className="container-page flex items-center justify-between py-4">
          <Link to="/guests" className="text-xl font-bold">Hotel Guest Management</Link>
          <nav className="flex items-center gap-4">
            <NavLink to="/guests" className={({isActive})=>`btn btn-outline ${isActive ? 'ring-2 ring-blue-500' : ''}`}>Guests</NavLink>
            <NavLink to="/guests/new" className={({isActive})=>`btn btn-primary ${isActive ? 'ring-2 ring-blue-500' : ''}`}>Add Guest</NavLink>
          </nav>
        </div>
      </header>
      <main className="container-page py-6">
        <Outlet />
      </main>
    </div>
  );
}