import { Link, useLocation } from 'react-router-dom';
import { PenSquare } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className={`glass-nav ${styles.navbar}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoText}>Journal.</span>
        </Link>
        <div className={styles.navLinks}>
          <Link to="/" className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`}>Home</Link>
          <Link to="/about" className={`${styles.link} ${location.pathname === '/about' ? styles.active : ''}`}>About</Link>
          <Link to="/create" className={`btn-primary ${styles.writeBtn}`}>
            <PenSquare size={18} />
            <span>Write a Post</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
