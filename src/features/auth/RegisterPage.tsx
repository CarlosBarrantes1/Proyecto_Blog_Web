import { useState } from "react";
import { authService } from "./authService";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); // Limpiar errores

    if (password !== confirmPassword) {
      return setError("Las contraseñas no coinciden");
    }
    
    setLoading(true);
    try {
      await authService.register(username, password);
      alert("✅ Cuenta creada con éxito. Ahora puedes iniciar sesión.");
      navigate("/login");
    } catch (err: any) {
      // 🔍 Esto nos dirá qué salió mal en la consola (F12)
      console.error("Error completo:", err);
      const msg = err.response?.data?.message || "El usuario ya existe o los datos son inválidos.";
      setError(`Error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.bgWrap}>
      <div style={styles.glassCard}>
        <header style={styles.header}>
          <div style={styles.logoCircle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block',margin:'0 auto'}}>
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={styles.title}>Únete a Blog<span style={{color: '#6366f1'}}>Pro</span></h2>
          <p style={styles.subtitle}>Crea tu cuenta profesional hoy mismo</p>
        </header>

        <form onSubmit={handleRegister} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nombre de Usuario</label>
            <input 
              style={styles.input}
              placeholder="Ej: carlos_dev"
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

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirmar Contraseña</label>
            <input 
              type="password"
              style={styles.input}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && <p style={styles.errorMsg}>⚠️ {error}</p>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Procesando..." : "Crear Cuenta Profesional"}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={{color: '#94a3b8'}}>
            ¿Ya eres miembro? <Link to="/login" style={styles.linkBold}>Inicia Sesión</Link>
          </p>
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
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    padding: '40px 20px',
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
  header: {
    marginBottom: '32px',
  },
  title: { 
    margin: '0 0 8px 0', 
    color: '#fff', 
    fontSize: '2.2rem', 
    fontWeight: 800,
    letterSpacing: '-1px' 
  },
  subtitle: { 
    margin: '0', 
    color: '#94a3b8', 
    fontSize: '1rem',
    fontWeight: 500 
  },
  form: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '20px',
    textAlign: 'left' 
  },
  inputGroup: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '8px' 
  },
  label: { 
    fontSize: '0.85rem', 
    fontWeight: '700', 
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginLeft: '4px'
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
    border: '1px solid rgba(239, 68, 68, 0.2)'
  },
  footer: { 
    marginTop: '24px', 
    fontSize: '0.9rem', 
    textAlign: 'center' 
  },
  linkBold: {
    color: '#6366f1',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
};