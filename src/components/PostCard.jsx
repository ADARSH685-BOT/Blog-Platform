import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import { formatDate } from '../utils/helpers';
import styles from './PostCard.module.css';

const PostCard = ({ post }) => {
  return (
    <Link to={`/post/${post.id}`} className={styles.card}>
      {post.coverImage && (
        <div className={styles.imageContainer}>
          <img src={post.coverImage} alt={post.title} className={styles.image} />
          <span className={styles.categoryBadge}>{post.category}</span>
        </div>
      )}
      <div className={styles.content}>
        {!post.coverImage && <span className={styles.categoryBadgeInline}>{post.category}</span>}
        <h2 className={styles.title}>{post.title}</h2>
        <p className={styles.excerpt}>{post.content.substring(0, 120)}...</p>
        
        <div className={styles.meta}>
          <div className={styles.author}>
            <div className={styles.avatar}>{post.author.charAt(0)}</div>
            <span className={styles.authorName}>{post.author}</span>
          </div>
          
          <div className={styles.details}>
            <span className={styles.metaItem}>
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            <span className={styles.metaItem}>
              <Clock size={14} />
              {post.readTime} min read
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
