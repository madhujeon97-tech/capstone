import { Link, useNavigate } from 'react-router-dom';
import { Activity, LogOut, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Layout({ children }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  function handleLogout() { logout(); navigate('/login'); }
  return <div className="app-shell"><header className="topbar"><Link to="/dashboard" className="brand"><span className="brand-icon"><Activity size={21}/></span><span>medtime</span></Link><nav><Link to="/dashboard">Dashboard</Link><Link className="nav-add" to="/medicines/new"><Plus size={16}/> Add medicine</Link><span className="user-chip">{user?.name?.[0]?.toUpperCase()}</span><button className="icon-button" onClick={handleLogout} title="Logout"><LogOut size={18}/></button></nav></header><main className="main-content">{children}</main><footer>MedTime · Your personal reminder space</footer></div>;
}
