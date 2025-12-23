import type { BlogHome } from "../types/Blog";
import { useAuth } from "../features/auth/AuthContext";
// import { blogService } from "../blogs/blogService";
import { useNavigate } from "react-router-dom";
import { blogService } from "../features/blogs/blogService";

interface BlogCardProps {
  blog: BlogHome;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const { user } = useAuth(); 
  const navigate = useNavigate();

  const isOwner = user?.username?.trim() === blog.author?.trim();
  const isAdmin = user?.role === "ADMIN" || user?.role === "ROLE_ADMIN";

  // Genera una imagen según la categoría o una por defecto (Temática Tech Profesional)
  const getImageUrl = (category: string) => {
    const cat = category?.toLowerCase();
    if (cat?.includes("java") && !cat?.includes("javascript")) 
      return "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=600"; // Java / Code
    if (cat?.includes("spring")) 
      return "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=600"; // Spring / Abstract Tech
    if (cat?.includes("angular")) 
      return "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&q=80&w=600"; // Angular / Web Dev
    if (cat?.includes("javascript") || cat?.includes("js")) 
      return "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=600"; // JavaScript / Code
    
    return `https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600&sig=${blog.id}`;
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`¿Estás seguro de eliminar "${blog.title}"?`)) {
      try {
        await blogService.delete(blog.id);
        window.location.reload(); 
      } catch (error) {
        alert("No tienes permisos.");
      }
    }
  };

  return (
    <div style={styles.card} onClick={() => navigate(`/blog/${blog.id}`)}>
      <div style={styles.imageWrap}>
        <img src={getImageUrl(blog.category)} alt="post cover" style={styles.image} />
        <div style={styles.overlay} />
        <span style={styles.categoryTag}>{blog.category}</span>
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{blog.title}</h3>
        <div style={styles.footer}>
          <div style={styles.authorInfo}>
            <div style={styles.miniAvatar}>{blog.author?.charAt(0).toUpperCase()}</div>
            <span style={styles.authorName}>{blog.author}</span>
          </div>
          <span style={styles.comments}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" style={{marginRight:4}}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2"/></svg>
            {blog.totalComments || 0}
          </span>
        </div>
        <div style={styles.actions}>
          <button style={styles.readBtn}>
            Leer más
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style={{marginLeft:6}}><path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          {(isOwner || isAdmin) && (
            <div style={styles.adminButtons}>
              <button 
                onClick={(e) => { e.stopPropagation(); navigate(`/edit/${blog.id}`); }} 
                style={styles.iconBtnEdit}
                title="Editar"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M4 21h4.5l10-10.1a2.1 2.1 0 0 0-3-3L5.5 18v3z" stroke="currentColor" strokeWidth="2"/></svg>
              </button>
              <button onClick={handleDelete} style={styles.iconBtnDelete} title="Eliminar">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" stroke="currentColor" strokeWidth="2"/></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  card: {
    borderRadius: '20px',
    background: 'rgba(30, 41, 59, 0.5)', // Slate 800 con transparencia
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backdropFilter: 'blur(10px)',
    position: 'relative',
  },
  imageWrap: {
    position: 'relative',
    width: '100%',
    height: '180px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(to bottom, transparent 0%, rgba(15, 23, 42, 0.6) 100%)',
  },
  categoryTag: {
    position: 'absolute',
    right: '16px',
    top: '16px',
    background: 'rgba(99, 102, 241, 0.9)',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: '8px',
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    zIndex: 2,
  },
  content: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  title: {
    margin: '0 0 16px 0',
    fontSize: '1.25rem',
    color: '#fff',
    fontWeight: 700,
    lineHeight: '1.4',
    height: '2.8em',
    overflow: 'hidden',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingTop: '16px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  authorInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  miniAvatar: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: '#6366f1',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  },
  authorName: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    fontWeight: '500',
  },
  comments: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.85rem',
    color: '#6366f1',
    fontWeight: '600',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    marginTop: 'auto',
    alignItems: 'center',
  },
  readBtn: {
    flex: 1,
    padding: '10px',
    cursor: 'pointer',
    background: 'rgba(255, 255, 255, 0.03)',
    color: '#fff',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminButtons: {
    display: 'flex',
    gap: '8px',
  },
  iconBtnEdit: {
    background: 'rgba(234, 179, 8, 0.1)',
    color: '#eab308',
    border: 'none',
    borderRadius: '8px',
    padding: '10px',
    cursor: 'pointer',
    display: 'flex',
    transition: 'all 0.2s',
  },
  iconBtnDelete: {
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: 'none',
    borderRadius: '8px',
    padding: '10px',
    cursor: 'pointer',
    display: 'flex',
    transition: 'all 0.2s',
  },
};