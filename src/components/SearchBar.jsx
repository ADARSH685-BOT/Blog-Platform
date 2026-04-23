import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.searchWrapper}>
      <Search className={styles.icon} size={20} />
      <input
        type="text"
        placeholder="Search articles by title or content..."
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
