import { Link, Outlet } from 'react-router-dom';

export function PublicLayout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <strong>PublicLayout</strong>
        <Link to="/user/login">Login</Link>
        <Link to="/user/register">Register</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
