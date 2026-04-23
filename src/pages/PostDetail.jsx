import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Trash2, Calendar, Clock, MessageCircle } from 'lucide-react';
import { usePosts } from '../hooks/usePosts';
import { formatDate, generateId } from '../utils/helpers';
import CommentForm from '../components/CommentForm';
import CommentItem from '../components/CommentItem';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import styles from './PostDetail.module.css';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPostById, addComment, toggleLike, deletePost } = usePosts();
  
  const [post, setPost] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  useEffect(() => {
    const fetchedPost = getPostById(id);
    if (fetchedPost) {
      setPost(fetchedPost);
      // Check if liked in this session (simple mock since we don't track users)
      const likedPosts = JSON.parse(sessionStorage.getItem('likedPosts') || '[]');
      setIsLiked(likedPosts.includes(id));
    } else {
      setPost(null);
    }
  }, [id, getPostById]);

  // If we haven't loaded or post doesn't exist
  if (post === null) {
    return (
      <div className="container">
        <div style={{ marginTop: '40px' }}>
          <button className="btn-secondary" onClick={() => navigate('/')}>
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>
        <EmptyState message="The post you are looking for does not exist." />
      </div>
    );
  }

  const handleLike = () => {
    let likedPosts = JSON.parse(sessionStorage.getItem('likedPosts') || '[]');
    
    if (isLiked) {
      toggleLike(id, false);
      likedPosts = likedPosts.filter(pId => pId !== id);
    } else {
      toggleLike(id, true);
      likedPosts.push(id);
    }
    
    sessionStorage.setItem('likedPosts', JSON.stringify(likedPosts));
    setIsLiked(!isLiked);
    // Optimistic update
    setPost(prev => ({ ...prev, likes: isLiked ? prev.likes - 1 : prev.likes + 1 }));
  };

  const handleAddComment = (commentData) => {
    const newComment = {
      id: generateId(),
      name: commentData.name,
      text: commentData.text,
      date: new Date().toISOString()
    };
    addComment(id, newComment);
    // Optimistic update
    setPost(prev => ({
      ...prev,
      comments: [newComment, ...(prev.comments || [])]
    }));
  };

  const handleDelete = () => {
    deletePost(id);
    navigate('/');
  };

  return (
    <div className={`animate-fade-in ${styles.articleWrapper}`}>
      <div className="container">
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
      </div>

      {post.coverImage && (
        <div className={styles.coverImageContainer}>
          <img src={post.coverImage} alt={post.title} className={styles.coverImage} />
        </div>
      )}

      <article className={`container ${styles.article}`}>
        <header className={styles.header}>
          <span className={styles.categoryBadge}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.metaRow}>
            <div className={styles.authorSection}>
              <div className={styles.avatar}>{post.author.charAt(0)}</div>
              <div>
                <div className={styles.authorName}>{post.author}</div>
                <div className={styles.dateRow}>
                  <span className={styles.metaItem}>
                    <Calendar size={14} /> {formatDate(post.date)}
                  </span>
                  <span className={styles.metaItem}>
                    <Clock size={14} /> {post.readTime} min read
                  </span>
                </div>
              </div>
            </div>
            
            <button 
              className={styles.deleteBtn}
              onClick={() => setIsDeleteDialogOpen(true)}
              title="Delete Post"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </header>

        <div className={styles.content}>
          {post.content.split('\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.actionsBar}>
          <button 
            className={`${styles.actionBtn} ${isLiked ? styles.liked : ''}`} 
            onClick={handleLike}
          >
            <Heart size={24} fill={isLiked ? "var(--color-accent-primary)" : "none"} />
            <span>{post.likes} {post.likes === 1 ? 'Like' : 'Likes'}</span>
          </button>
          <div className={styles.actionItem}>
            <MessageCircle size={24} />
            <span>{(post.comments || []).length} {post.comments?.length === 1 ? 'Comment' : 'Comments'}</span>
          </div>
        </div>

        <section className={styles.commentsSection}>
          <h2 className={styles.commentsTitle}>Discussion</h2>
          
          <CommentForm onSubmit={handleAddComment} />
          
          <div className={styles.commentsList}>
            {(post.comments || []).length > 0 ? (
              post.comments.map(comment => (
                <CommentItem key={comment.id} comment={comment} />
              ))
            ) : (
              <p className={styles.noComments}>Be the first to share your thoughts!</p>
            )}
          </div>
        </section>
      </article>

      <ConfirmDialog 
        isOpen={isDeleteDialogOpen}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </div>
  );
};

export default PostDetail;
