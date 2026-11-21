import { Link, Outlet } from 'react-router-dom';

export function AppMainLayout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <strong>AppMainLayout</strong>
        <Link to="/todo/list">Todo list</Link>
        <Link to="/todo/details">Todo details</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
