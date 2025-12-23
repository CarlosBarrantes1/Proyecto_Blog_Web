import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function UserList() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("api/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error al cargar usuarios", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div style={styles.loaderContainer}>
      <div style={styles.loader}>Cargando panel de administración...</div>
    </div>
  );

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>Gestión de Usuarios</h2>
            <p style={styles.subtitle}>Administra los accesos y roles de la plataforma</p>
          </div>
          <span style={styles.badgeCount}>{users.length} Usuarios</span>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nombre de Usuario</th>
                <th style={styles.th}>Rol de Sistema</th>
                <th style={styles.th}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={styles.tr}>
                  <td style={styles.td}>
                    <span style={styles.idBadge}>{u.id}</span>
                  </td>
                  <td style={{ ...styles.td, fontWeight: '600', color: '#fff' }}>
                    <div style={styles.userCell}>
                      <div style={styles.avatarMini}>{u.username.charAt(0).toUpperCase()}</div>
                      {u.username}
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={u.role === 'ADMIN' || u.role === 'ROLE_ADMIN' ? styles.adminTag : styles.userTag}>
                      {u.role.replace('ROLE_', '')}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.statusWrapper}>
                      <span style={styles.activeDot}></span>
                      <span style={{color: '#94a3b8', fontSize: '0.85rem'}}>Activo</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  pageWrapper: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
    paddingTop: '80px',
  },
  container: { 
    padding: '40px 20px', 
    maxWidth: '1100px', 
    margin: '0 auto',
    fontFamily: 'Inter, Segoe UI, sans-serif'
  },
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'flex-end', 
    marginBottom: '32px',
    borderLeft: '4px solid #6366f1',
    paddingLeft: '20px'
  },
  title: { 
    margin: 0, 
    color: '#fff', 
    fontSize: '2rem', 
    fontWeight: '800',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    margin: '4px 0 0 0',
    color: '#94a3b8',
    fontSize: '1rem'
  },
  badgeCount: { 
    backgroundColor: 'rgba(99, 102, 241, 0.1)', 
    color: '#818cf8', 
    padding: '8px 16px', 
    borderRadius: '12px', 
    fontSize: '0.85rem',
    fontWeight: '700',
    border: '1px solid rgba(99, 102, 241, 0.2)'
  },
  tableWrapper: { 
    background: 'rgba(30, 41, 59, 0.7)', 
    borderRadius: '20px', 
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.2)', 
    overflow: 'hidden',
    backdropFilter: 'blur(12px)'
  },
  table: { 
    width: '100%', 
    borderCollapse: 'collapse',
    textAlign: 'left'
  },
  th: { 
    backgroundColor: 'rgba(15, 23, 42, 0.5)', 
    padding: '20px', 
    color: '#64748b', 
    textTransform: 'uppercase', 
    fontSize: '0.75rem', 
    letterSpacing: '1px',
    fontWeight: '700',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
  },
  td: { 
    padding: '20px', 
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)', 
    color: '#cbd5e1', 
    fontSize: '0.95rem' 
  },
  tr: { 
    transition: 'all 0.2s',
    cursor: 'default'
  },
  userCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  avatarMini: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#fff'
  },
  idBadge: {
    fontFamily: 'monospace',
    color: '#6366f1',
    background: 'rgba(99, 102, 241, 0.1)',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '0.85rem'
  },
  adminTag: { 
    backgroundColor: 'rgba(245, 158, 11, 0.1)', 
    color: '#fbbf24', 
    padding: '6px 12px', 
    borderRadius: '8px', 
    fontSize: '0.75rem', 
    fontWeight: '700',
    border: '1px solid rgba(245, 158, 11, 0.2)'
  },
  userTag: { 
    backgroundColor: 'rgba(99, 102, 241, 0.1)', 
    color: '#818cf8', 
    padding: '6px 12px', 
    borderRadius: '8px', 
    fontSize: '0.75rem', 
    fontWeight: '700',
    border: '1px solid rgba(99, 102, 241, 0.2)'
  },
  statusWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  activeDot: { 
    height: '8px', 
    width: '8px', 
    backgroundColor: '#10b981', 
    borderRadius: '50%', 
    boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
  },
  loaderContainer: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  loader: { 
    color: '#6366f1', 
    fontSize: '1.2rem', 
    fontWeight: '600',
    letterSpacing: '1px'
  }
};