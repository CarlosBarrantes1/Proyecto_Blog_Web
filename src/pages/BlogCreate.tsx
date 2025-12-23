import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Category } from "../types/Blog";
import { useAuth } from "../features/auth/AuthContext";
import { blogService } from "../features/blogs/blogService";

export default function BlogCreate() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<string>("JAVA");
  const [loading, setLoading] = useState(false);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await blogService.create({ title, content, category });
      alert("🎉 ¡Blog publicado con éxito!");
      navigate("/");
    } catch (error) {
      console.error("Error al crear el blog:", error);
      alert("Hubo un error al publicar el blog.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.bgWrap}>
      <div style={styles.glassCard}>
        {/* Cabecera del Formulario */}
        <header style={styles.header}>
          <div style={styles.logoCircle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block',margin:'0 auto'}}>
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={styles.mainTitle}>Crear Publicación</h2>
          <p style={styles.subtitle}>
            Compartiendo conocimiento como <span style={{color: '#818cf8', fontWeight: '700'}}>@{user?.username}</span>
          </p>
        </header>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Campo: Título */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Título del Artículo</label>
            <div style={styles.inputWrapper}>
              <input 
                style={styles.input}
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                required 
                placeholder="Ej: Dominando la Reactividad en Angular"
              />
            </div>
          </div>

          {/* Campo: Categoría */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Tecnología Principal</label>
            <div style={styles.selectWrapper}>
              <select 
                style={styles.select}
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat} style={{background: '#0f172a', color: '#fff'}}>{cat}</option>
                ))}
              </select>
              <div style={styles.selectIconContainer}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Campo: Contenido */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Cuerpo del Contenido</label>
            <textarea 
              style={styles.textarea}
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
              required 
              placeholder="Escribe aquí tu análisis técnico, tutorial o reflexión..."
            />
          </div>

          {/* Botones de Acción */}
          <div style={styles.buttonGroup}>
            <button 
              type="button" 
              onClick={() => navigate("/")} 
              style={styles.cancelBtn}
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={loading} 
              style={styles.submitBtn}
            >
              {loading ? (
                <span style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px'}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" style={{animation: 'spin 1s linear infinite'}}>
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/>
                  </svg>
                  Publicando...
                </span>
              ) : "Publicar Ahora"}
            </button>
          </div>
        </form>
      </div>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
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
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=2070")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    padding: '60px 20px',
  },
  glassCard: {
    background: 'rgba(30, 41, 59, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '28px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    padding: '48px 40px',
    maxWidth: '800px',
    width: '100%',
    textAlign: 'center',
    backdropFilter: 'blur(16px)',
    position: 'relative',
    zIndex: 2,
  },
  logoCircle: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    borderRadius: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px auto',
    boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.5)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  mainTitle: {
    fontSize: '2.4rem',
    color: '#fff',
    marginBottom: '10px',
    fontWeight: '800',
    letterSpacing: '-1.5px',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1.05rem',
    fontWeight: '500',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
    textAlign: 'left',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#6366f1',
    textTransform: 'uppercase',
    letterSpacing: '1.2px',
    marginLeft: '4px',
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    width: '100%',
    padding: '16px 20px',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1.05rem',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    color: '#fff',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  },
  selectWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  select: {
    width: '100%',
    padding: '16px 20px',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1.05rem',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    color: '#fff',
    cursor: 'pointer',
    outline: 'none',
    appearance: 'none',
    transition: 'all 0.3s ease',
  },
  selectIconContainer: {
    position: 'absolute',
    right: '20px',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
  },
  textarea: {
    width: '100%',
    padding: '20px',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1.05rem',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    color: '#fff',
    minHeight: '250px',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: '1.7',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  },
  buttonGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '10px',
  },
  submitBtn: {
    flex: 2,
    padding: '18px',
    backgroundColor: '#6366f1',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    fontSize: '1.1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.4)',
  },
  cancelBtn: {
    flex: 1,
    padding: '18px',
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '14px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  }
};