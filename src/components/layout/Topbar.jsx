import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Topbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="topbar">
      <div />
      <div className="topbar-right">
        <span className="topbar-user">{user?.username} ({user?.role})</span>
        <button className="btn btn-sm btn-outline" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
