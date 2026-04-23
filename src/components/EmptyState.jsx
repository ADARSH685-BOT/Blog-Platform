import { FileQuestion } from 'lucide-react';
import styles from './EmptyState.module.css';

const EmptyState = ({ message = "Nothing found here." }) => {
  return (
    <div className={`animate-fade-in ${styles.emptyContainer}`}>
      <div className={styles.iconWrapper}>
        <FileQuestion size={48} className={styles.icon} />
      </div>
      <h3 className={styles.message}>{message}</h3>
    </div>
  );
};

export default EmptyState;
