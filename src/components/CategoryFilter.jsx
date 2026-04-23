import styles from './CategoryFilter.module.css';

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className={styles.filterContainer}>
      <button
        className={`${styles.categoryBtn} ${selectedCategory === 'All' ? styles.active : ''}`}
        onClick={() => onSelectCategory('All')}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          className={`${styles.categoryBtn} ${selectedCategory === category ? styles.active : ''}`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
