import { formatDate } from '../utils/helpers';
import styles from './CommentItem.module.css';

const CommentItem = ({ comment }) => {
  const initials = comment.name ? comment.name.substring(0, 2).toUpperCase() : 'U';
  
  // Create a somewhat unique color based on the name hash
  const colors = ['#FF6B6B', '#F4A261', '#2A9D8F', '#E76F51', '#264653'];
  const colorIndex = comment.name ? comment.name.length % colors.length : 0;
  const avatarBg = colors[colorIndex];

  return (
    <div className={`animate-fade-in ${styles.comment}`}>
      <div 
        className={styles.avatar} 
        style={{ backgroundColor: avatarBg }}
      >
        {initials}
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.name}>{comment.name}</span>
          <span className={styles.date}>{formatDate(comment.date)}</span>
        </div>
        <p className={styles.text}>{comment.text}</p>
      </div>
    </div>
  );
};

export default CommentItem;
