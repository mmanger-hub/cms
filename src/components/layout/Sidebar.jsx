import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">CMS</div>
      <nav>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
          Dashboard
        </NavLink>
        <NavLink to="/posts" className={({ isActive }) => isActive ? 'active' : ''}>
          Posts
        </NavLink>
        <NavLink to="/media" className={({ isActive }) => isActive ? 'active' : ''}>
          Media
        </NavLink>
      </nav>
    </aside>
  );
}
