import { useState } from "react";
import { authService } from "./authService";
import { useAuth } from "./AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await authService.login(username, password);
      const decoded: any = jwtDecode(data.token);
      
      const userToSave = {
        username: decoded.sub || username,
        role: decoded.role || "USER"
      };

      login(data.token, userToSave); 
      navigate("/");
    } catch (err) {
      setError("Credenciales incorrectas");
    }
  };

    return (
      <div style={styles.bgWrap}>
        <div style={styles.glassCard}>
          <div style={styles.logoCircle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block',margin:'0 auto'}}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={styles.title}>Blog<span style={{color: '#6366f1'}}>Pro</span></h2>
          <p style={styles.subtitle}>Inicia sesión en tu panel profesional</p>
          <form onSubmit={handleSubmit} style={styles.form} autoComplete="off">
            <div style={styles.inputGroup}>
              <label style={styles.label}>Usuario</label>
              <input
                style={styles.input}
                placeholder="Nombre de usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Contraseña</label>
              <input
                type="password"
                style={styles.input}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p style={styles.errorMsg}>⚠️ {error}</p>}
            <button type="submit" style={styles.button}>
              Acceder al Sistema
            </button>
          </form>
          <div style={styles.footerLinks}>
            <span style={styles.link}>¿Olvidaste tu contraseña?</span>
          </div>
          <div style={styles.footerLinks}>
            <span style={{color: '#94a3b8'}}>¿No tienes cuenta? <Link to="/register" style={styles.linkBold}>Regístrate ahora</Link></span>
          </div>
        </div>
      </div>
    );
}

// --- ESTILO PROFESIONAL DARK / SAAS ---
const styles: any = {
  bgWrap: {
    minHeight: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2070")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    fontFamily: 'Inter, Segoe UI, sans-serif',
  },
  glassCard: {
    background: 'rgba(30, 41, 59, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
    padding: '48px 40px',
    maxWidth: '400px',
    width: '100%',
    textAlign: 'center',
    backdropFilter: 'blur(12px)',
    position: 'relative',
    zIndex: 2,
  },
  logoCircle: {
    width: '60px',
    height: '60px',
    background: '#6366f1',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px auto',
    boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
  },
  title: {
    margin: '0 0 8px 0',
    color: '#fff',
    fontSize: '2.2rem',
    fontWeight: 800,
    letterSpacing: '-1px',
  },
  subtitle: {
    margin: '0 0 32px 0',
    color: '#94a3b8',
    fontSize: '1rem',
    fontWeight: 500,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    textAlign: 'left',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginLeft: '4px',
  },
  input: {
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1rem',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    color: '#fff',
    outline: 'none',
    transition: 'all 0.2s',
  },
  button: {
    padding: '16px',
    marginTop: '12px',
    background: '#6366f1',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
    transition: 'all 0.2s',
  },
  errorMsg: {
    color: '#ef4444',
    fontSize: '0.9rem',
    textAlign: 'center',
    fontWeight: '600',
    background: 'rgba(239, 68, 68, 0.1)',
    borderRadius: '8px',
    padding: '10px',
    margin: '0',
    border: '1px solid rgba(239, 68, 68, 0.2)',
  },
  footerLinks: {
    marginTop: '20px',
    fontSize: '0.9rem',
    textAlign: 'center',
  },
  link: {
    color: '#64748b',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.2s',
  },
  linkBold: {
    color: '#6366f1',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
};