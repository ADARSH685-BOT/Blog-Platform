import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts';
import { generateId, calculateReadTime } from '../utils/helpers';
import styles from './CreatePost.module.css';

const CATEGORIES = ['Tech', 'Lifestyle', 'Travel', 'Food', 'Other'];

const CreatePost = () => {
  const { createPost } = usePosts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Tech',
    coverImage: '',
    content: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (formData.title.length > 100) newErrors.title = 'Title must be less than 100 characters';
    if (!formData.author.trim()) newErrors.author = 'Author name is required';
    if (!formData.content.trim()) newErrors.content = 'Content is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      const newPost = {
        id: generateId(),
        ...formData,
        date: new Date().toISOString(),
        readTime: calculateReadTime(formData.content),
        likes: 0,
        comments: []
      };
      
      createPost(newPost);
      navigate('/');
    }
  };

  return (
    <div className={`container animate-fade-in ${styles.createWrapper}`}>
      <h1 className={styles.pageTitle}>Write a Post</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
            placeholder="Give your post a title..."
          />
          <div className={styles.metaRow}>
            {errors.title ? (
              <span className={styles.errorText}>{errors.title}</span>
            ) : <span />}
            <span className={styles.charCount}>
              {formData.title.length} / 100
            </span>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Author Name</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className={`${styles.input} ${errors.author ? styles.inputError : ''}`}
            />
            {errors.author && <span className={styles.errorText}>{errors.author}</span>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={styles.select}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Cover Image URL (Optional)</label>
          <input
            type="url"
            name="coverImage"
            value={formData.coverImage}
            onChange={handleChange}
            className={styles.input}
            placeholder="https://example.com/image.jpg"
          />
          {formData.coverImage && (
            <div className={styles.imagePreview}>
              <img src={formData.coverImage} alt="Cover preview" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className={`${styles.textarea} ${errors.content ? styles.inputError : ''}`}
            placeholder="Write your story..."
            rows={15}
          />
          {errors.content && <span className={styles.errorText}>{errors.content}</span>}
        </div>

        <div className={styles.actions}>
          <button type="button" className="btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
