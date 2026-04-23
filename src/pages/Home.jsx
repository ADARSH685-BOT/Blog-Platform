import { useState, useMemo } from 'react';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import EmptyState from '../components/EmptyState';
import styles from './Home.module.css';

const CATEGORIES = ['Tech', 'Lifestyle', 'Travel', 'Food', 'Other'];
const SORT_OPTIONS = ['Newest First', 'Oldest First', 'Most Commented'];

const Home = () => {
  const { posts } = usePosts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest First');

  const filteredAndSortedPosts = useMemo(() => {
    let result = [...posts];

    // Filter by search term
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(
        post => 
          post.title.toLowerCase().includes(lowerSearch) || 
          post.content.toLowerCase().includes(lowerSearch)
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(post => post.category === selectedCategory);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'Newest First') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'Oldest First') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'Most Commented') {
        const commentsA = a.comments?.length || 0;
        const commentsB = b.comments?.length || 0;
        return commentsB - commentsA;
      }
      return 0;
    });

    return result;
  }, [posts, searchTerm, selectedCategory, sortBy]);

  return (
    <div className={`container animate-fade-in ${styles.home}`}>
      <header className={styles.header}>
        <h1 className={styles.pageTitle}>Latest Articles</h1>
        <p className={styles.subtitle}>Discover stories, thinking, and expertise from writers on any topic.</p>
        
        <div className={styles.controls}>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter 
            categories={CATEGORIES} 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
          
          <div className={styles.sortWrapper}>
            <span className={styles.sortLabel}>Sort by:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.sortSelect}
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {filteredAndSortedPosts.length > 0 ? (
          <div className={styles.grid}>
            {filteredAndSortedPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState message="No articles found matching your criteria. Try adjusting your filters!" />
        )}
      </main>
    </div>
  );
};

export default Home;
