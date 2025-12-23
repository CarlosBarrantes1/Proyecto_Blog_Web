import { useEffect, useState, useRef } from "react";
// import { blogService } from "./blogService";
// import { BlogHome, CategoryMap } from "../types/Blog";
import BlogCard from "../components/BlogCard";
import { Category, type BlogHome } from "../types/Blog";
import { blogService } from "../features/blogs/blogService";

export default function BlogHome() {
  const [blogs, setBlogs] = useState<BlogHome[]>([]);
  const [tipo, setTipo] = useState("recentes");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    const loadData = async () => {
      setLoading(true);
      try {
        const fetchTipo = (tipo === "categoria" && !category) ? "recentes" : tipo;
        const selectedCategory = category === "" ? undefined : category;
        const data = await blogService.getHomeBlogs(fetchTipo, selectedCategory);
        if (!ignore) setBlogs(data);
      } catch (error) {
        console.error("Error al cargar blogs", error);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    loadData();
    return () => { ignore = true; };
  }, [tipo, category]);

  return (
    <div style={styles.bgWrap}>
      <div style={styles.glassCard}>
        <header style={styles.header}>
          <div style={styles.logoCircle}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block',margin:'0 auto'}}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 style={styles.mainTitle}>Explora el Blog</h1>
          <p style={styles.subtitle}>Contenido premium para mentes innovadoras</p>
        </header>

        <div style={styles.filterContainer}>
          <div style={styles.segmentedControl}>
            {[
              { id: 'recentes', label: 'Recientes', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2"/></svg> },
              { id: 'comentados', label: 'Populares', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M17.6 14.4c.5-1 .7-2.2.7-3.4 0-4.4-3.6-8-8-8s-8 3.6-8 8c0 1.2.3 2.4.8 3.4l-1.1 4.6 4.6-1.1c1 .5 2.2.8 3.4.8 4.4 0 8-3.6 8-8z" stroke="currentColor" strokeWidth="2"/></svg> },
              { id: 'categoria', label: 'Categorías', icon: <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="2"/></svg> }
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => { setTipo(opt.id); if(opt.id !== 'categoria') setCategory(""); }}
                style={{
                  ...styles.segmentBtn,
                  backgroundColor: tipo === opt.id ? '#6366f1' : 'transparent',
                  color: tipo === opt.id ? '#fff' : '#94a3b8',
                  boxShadow: tipo === opt.id ? '0 4px 12px rgba(99, 102, 241, 0.3)' : 'none',
                }}
              >
                <span style={{marginRight: '8px', display: 'flex'}}>{opt.icon}</span>
                {opt.label}
              </button>
            ))}
          </div>

          {tipo === 'categoria' && (
            <div style={styles.categoryChips}>
              <button 
                onClick={() => setCategory("")}
                style={{
                  ...styles.chip,
                  borderColor: category === "" ? '#6366f1' : 'rgba(255,255,255,0.1)',
                  background: category === "" ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  color: category === "" ? '#818cf8' : '#94a3b8',
                }}
              >
                Todos
              </button>
              {Object.values(Category).map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    ...styles.chip,
                    borderColor: category === cat ? '#6366f1' : 'rgba(255,255,255,0.1)',
                    background: category === cat ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                    color: category === cat ? '#818cf8' : '#94a3b8',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div style={styles.loader}>Cargando contenido...</div>
        ) : (
          <div style={styles.grid}>
            {blogs.map(blog => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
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
    // Fondo con imagen abstracta profesional y overlay oscuro
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    padding: '40px 20px',
  },
  glassCard: {
    background: 'rgba(30, 41, 59, 0.7)', // Slate 800 con transparencia
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
    padding: '48px 40px',
    maxWidth: '1200px',
    width: '100%',
    textAlign: 'center',
    backdropFilter: 'blur(12px)',
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: '32px',
  },
  logoCircle: {
    width: '60px',
    height: '60px',
    background: '#6366f1',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 15px auto',
    boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '10px',
  },
  mainTitle: {
    fontSize: '2.5rem',
    color: '#fff',
    marginBottom: '8px',
    fontWeight: '800',
    letterSpacing: '-1px',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    fontWeight: '500',
    letterSpacing: '0.2px',
  },
  filterContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
    margin: '0 auto',
    width: '100%',
  },
  segmentedControl: {
    display: 'flex',
    background: 'rgba(15, 23, 42, 0.6)',
    padding: '6px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    gap: '4px',
  },
  segmentBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 24px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
  },
  categoryChips: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '800px',
    animation: 'fadeIn 0.4s ease-out',
  },
  chip: {
    padding: '8px 18px',
    borderRadius: '100px',
    border: '1px solid',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: '32px',
    marginTop: '10px',
  },
  loader: {
    textAlign: 'center',
    padding: '80px',
    color: '#6366f1',
    fontWeight: '600',
    fontSize: '1.2rem',
    letterSpacing: '1px',
  },
};