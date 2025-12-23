import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CommentSection from "../features/blogs/CommentSection"; 
import { blogService } from "../features/blogs/blogService";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<any>(null);

  const fetchBlog = async () => {
    try {
      const data = await blogService.getById(Number(id));
      setBlog(data);
    } catch (err) {
      alert("Error al cargar el blog");
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [id]);

  if (!blog) return (
    <div style={styles.loaderContainer}>
      <div style={styles.loader}>Cargando artículo...</div>
    </div>
  );

  return (
    <div style={styles.pageBackground}>
      <div style={styles.container}>
        {/* Botón Volver */}
        <button onClick={() => navigate("/")} style={styles.backBtn}>
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" style={{marginRight: 8}}><path d="M19 12H5m0 0l7-7m-7 7l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Volver al inicio
        </button>

        <article style={styles.articleCard}>
          {/* Cabecera del Artículo */}
          <header style={styles.header}>
            <span style={styles.categoryBadge}>{blog.category}</span>
            <h1 style={styles.mainTitle}>{blog.title}</h1>
            
            <div style={styles.metaInfo}>
              <div style={styles.authorCircle}>
                {blog.author?.charAt(0).toUpperCase() || "A"}
              </div>
              <div style={styles.authorDetails}>
                <span style={styles.authorName}>{blog.author}</span>
                <span style={styles.dateText}>Publicado recientemente • 5 min lectura</span>
              </div>
            </div>
          </header>

          <div style={styles.divider} />

          {/* Cuerpo del Artículo */}
          <div style={styles.contentBody}>
            {blog.content}
          </div>

          {/* Sección de Comentarios */}
          <footer style={styles.commentSection}>
            <h3 style={styles.commentTitle}>
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" style={{marginRight: 10, verticalAlign: 'middle'}}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#6366f1" strokeWidth="2"/></svg>
              Conversación
            </h3>
            <div style={styles.commentBox}>
              <CommentSection 
                blogId={blog.id} 
                comments={blog.comments || []} 
                onCommentAdded={fetchBlog} 
              />
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}

// --- ESTILO PROFESIONAL DARK / SAAS ---
const styles: any = {
  pageBackground: {
    minHeight: '100vh',
    width: '100vw',
    backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.92)), url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=2070")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    padding: '40px 20px',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    transition: 'color 0.2s',
    padding: '8px 0',
  },
  articleCard: {
    background: 'rgba(30, 41, 59, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
    padding: '60px 50px',
    backdropFilter: 'blur(12px)',
  },
  header: {
    textAlign: 'left',
    marginBottom: '40px',
  },
  categoryBadge: {
    background: 'rgba(99, 102, 241, 0.15)',
    color: '#818cf8',
    padding: '6px 16px',
    borderRadius: '100px',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    border: '1px solid rgba(99, 102, 241, 0.2)',
  },
  mainTitle: {
    fontSize: '3rem',
    color: '#fff',
    margin: '24px 0',
    lineHeight: '1.2',
    fontWeight: '800',
    letterSpacing: '-1.5px',
  },
  metaInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginTop: '32px',
  },
  authorCircle: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
  },
  authorDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  authorName: {
    fontWeight: '700',
    color: '#fff',
    fontSize: '1.05rem',
  },
  dateText: {
    color: '#64748b',
    fontSize: '0.9rem',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
    margin: '40px 0',
  },
  contentBody: {
    fontSize: '1.2rem',
    lineHeight: '1.8',
    color: '#cbd5e1',
    whiteSpace: 'pre-wrap',
    marginBottom: '60px',
    textAlign: 'left',
  },
  commentSection: {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '50px',
  },
  commentTitle: {
    fontSize: '1.6rem',
    color: '#fff',
    marginBottom: '32px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
  },
  commentBox: {
    background: 'rgba(15, 23, 42, 0.4)',
    padding: '32px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  loaderContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#0f172a',
    color: '#6366f1',
    fontSize: '1.2rem',
    fontWeight: '600',
  },
  loader: {
    letterSpacing: '2px',
    textTransform: 'uppercase',
  }
};