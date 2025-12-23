import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { blogService } from "../features/blogs/blogService";
import { Category } from "../types/Blog";

export default function BlogEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [blogData, setBlogData] = useState({ 
    title: "", 
    content: "", 
    category: "JAVA" 
  });

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const data = await blogService.getById(Number(id));
        setBlogData({
          title: data.title,
          content: data.content,
          category: data.category
        });
      } catch (err) {
        alert("No se pudo cargar el blog");
        navigate("/");
      }
    };
    loadBlog();
  }, [id, navigate]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await blogService.update(Number(id), blogData);
      alert("✅ ¡Blog actualizado correctamente!");
      navigate("/");
    } catch (err) {
      alert("Error al actualizar: Verifica tus permisos.");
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
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={styles.mainTitle}>Editar artículo</h2>
          <p style={styles.subtitle}>
            Modificando publicación ID: <strong style={{color: '#6366f1'}}>{id}</strong>
          </p>
        </header>

        <form onSubmit={handleUpdate} style={styles.form}>
          {/* Campo: Título */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Título del Blog</label>
            <input 
              style={styles.input}
              value={blogData.title} 
              onChange={e => setBlogData({...blogData, title: e.target.value})} 
              required 
              placeholder="Ej: Microservicios con Spring Boot"
            />
          </div>

          {/* Campo: Categoría */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Categoría Técnica</label>
            <div style={styles.selectWrapper}>
              <select 
                style={styles.select}
                value={blogData.category} 
                onChange={e => setBlogData({...blogData, category: e.target.value})}
              >
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat} style={{background: '#1e293b'}}>{cat}</option>
                ))}
              </select>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style={styles.selectIcon}><path d="M6 9l6 6 6-6" stroke="#94a3b8" strokeWidth="2"/></svg>
            </div>
          </div>

          {/* Campo: Contenido */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Contenido del Artículo</label>
            <textarea 
              style={styles.textarea}
              value={blogData.content} 
              onChange={e => setBlogData({...blogData, content: e.target.value})} 
              required 
              placeholder="Escribe aquí el cuerpo de tu blog..."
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
              {loading ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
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
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=2072")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    padding: '60px 20px',
  },
  glassCard: {
    background: 'rgba(30, 41, 59, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
    padding: '48px 40px',
    maxWidth: '750px',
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
    textAlign: 'center',
    marginBottom: '32px',
  },
  mainTitle: {
    fontSize: '2.2rem',
    color: '#fff',
    marginBottom: '8px',
    fontWeight: '800',
    letterSpacing: '-1px',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1rem',
    fontWeight: '500',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    textAlign: 'left',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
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
    padding: '14px 18px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1rem',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    color: '#fff',
    outline: 'none',
    transition: 'all 0.2s',
  },
  selectWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  select: {
    width: '100%',
    padding: '14px 18px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1rem',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    color: '#fff',
    cursor: 'pointer',
    outline: 'none',
    appearance: 'none',
  },
  selectIcon: {
    position: 'absolute',
    right: '18px',
    pointerEvents: 'none',
  },
  textarea: {
    padding: '18px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '1rem',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    color: '#fff',
    minHeight: '220px',
    resize: 'vertical',
    outline: 'none',
    fontFamily: 'inherit',
    lineHeight: '1.6',
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    marginTop: '12px',
  },
  submitBtn: {
    flex: 2,
    padding: '16px',
    backgroundColor: '#6366f1',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
  },
  cancelBtn: {
    flex: 1,
    padding: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    color: '#94a3b8',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }
};