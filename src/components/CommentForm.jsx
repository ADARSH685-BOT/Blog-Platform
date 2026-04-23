import { useState } from 'react';
import { Send } from 'lucide-react';
import styles from './CommentForm.module.css';

const CommentForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setError('Both name and comment are required.');
      return;
    }

    onSubmit({ name, text });
    setName('');
    setText('');
    setError('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Leave a Comment</h3>
      
      {error && <div className={styles.error}>{error}</div>}
      
      <div className={styles.inputGroup}>
        <input
          type="text"
          placeholder="Your Name"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      
      <div className={styles.inputGroup}>
        <textarea
          placeholder="Add to the discussion..."
          className={styles.textarea}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
        />
      </div>
      
      <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
        <Send size={16} />
        Post Comment
      </button>
    </form>
  );
};

export default CommentForm;
