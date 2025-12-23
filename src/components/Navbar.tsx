import { useAuth } from "../features/auth/AuthContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // Para saber en qué página estamos
  const [isHovered, setIsHovered] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  const isAdmin = user.role === "ADMIN" || user.role === "ROLE_ADMIN";
  
  // Función para obtener la inicial del nombre
  const initial = user.username?.charAt(0).toUpperCase() || "U";

  return (
    <nav style={navStyles.nav}>
      <div style={navStyles.leftSection}>
        <Link to="/" style={navStyles.brand}>
          <span style={navStyles.logoIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16M4 12h10M4 18h16" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </span>
          <span style={navStyles.brandText}>Blog<span style={{color: '#6366f1'}}>Pro</span></span>
        </Link>
        <div style={navStyles.mainLinks}>
          {[
            { name: "Inicio", path: "/", icon: <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5"/><rect x="6" y="12" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg> },
            { name: "Crear Blog", path: "/create", icon: <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5"/><path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.5"/></svg> }
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onMouseEnter={() => setIsHovered(item.name)}
              onMouseLeave={() => setIsHovered(null)}
              style={{
                ...navStyles.link,
                color: location.pathname === item.path || isHovered === item.name ? '#fff' : '#94a3b8',
                background: location.pathname === item.path ? 'rgba(255,255,255,0.1)' : 'none',
                borderRadius: '10px',
                fontWeight: location.pathname === item.path ? 700 : 500,
              }}
            >
              <span style={{ marginRight: '8px', display: 'flex', alignItems: 'center' }}>{item.icon}</span>
              {item.name}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/usuarios" style={navStyles.adminBadge}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" style={{marginRight:6}}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 20c0-2.5 3.5-4 8-4s8 1.5 8 4" stroke="currentColor" strokeWidth="2"/></svg>
              Panel Admin
            </Link>
          )}
        </div>
      </div>
      <div style={navStyles.userSection}>
        <div style={navStyles.userProfile}>
          <div style={navStyles.avatarWrap}>
            <div style={navStyles.avatar}>{initial}</div>
          </div>
          <div style={navStyles.userInfo}>
            <span style={navStyles.userName}>{user.username}</span>
            <span style={isAdmin ? navStyles.roleAdmin : navStyles.roleUser}>
              {isAdmin ? "Administrador" : "Usuario"}
            </span>
          </div>
        </div>
        <button 
          onClick={handleLogout} 
          style={navStyles.logoutBtn}
          title="Cerrar sesión"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M16 17v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="2"/><path d="M21 12H9m0 0l3.5-3.5M9 12l3.5 3.5" stroke="currentColor" strokeWidth="2"/></svg>
        </button>
      </div>
    </nav>
  );
}

const navStyles: any = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    height: '68px',
    background: '#0f172a', // Slate 900 (Color serio y profesional)
    backdropFilter: 'blur(10px)',
    color: '#f8fafc',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    fontFamily: 'Inter, Segoe UI, sans-serif',
  },
  leftSection: { display: 'flex', alignItems: 'center', gap: '40px' },
  brand: { 
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    width: '34px',
    height: '34px',
    background: '#6366f1',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 15px rgba(99,102,241,0.3)',
  },
  brandText: {
    fontSize: '1.25rem',
    fontWeight: '800',
    letterSpacing: '-0.5px',
    color: '#fff',
  },
  mainLinks: { display: 'flex', alignItems: 'center', gap: '10px' },
  link: { 
    textDecoration: 'none', 
    fontSize: '0.95rem', 
    transition: 'all 0.2s ease',
    padding: '8px 14px',
    display: 'flex',
    alignItems: 'center',
  },
  adminBadge: {
    background: 'rgba(234, 179, 8, 0.1)',
    color: '#eab308',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: '700',
    textDecoration: 'none',
    border: '1px solid rgba(234, 179, 8, 0.2)',
    display: 'flex',
    alignItems: 'center',
    marginLeft: '10px',
  },
  userSection: { display: 'flex', alignItems: 'center', gap: '20px' },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '4px 12px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.03)',
  },
  avatarWrap: {
    padding: '2px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
  },
  avatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: '#0f172a',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    color: '#fff',
  },
  userInfo: { display: 'flex', flexDirection: 'column' },
  userName: { fontSize: '0.9rem', fontWeight: '600', color: '#fff' },
  roleAdmin: { fontSize: '0.7rem', color: '#eab308', fontWeight: 700, textTransform: 'uppercase' },
  roleUser: { fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' },
  logoutBtn: {
    background: 'transparent',
    color: '#94a3b8',
    border: '1px solid rgba(255,255,255,0.1)',
    padding: '8px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};