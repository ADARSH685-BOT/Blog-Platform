import { Mail, Globe, MessageCircle } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={`container animate-fade-in ${styles.aboutWrapper}`}>
      <div className={styles.hero}>
        <h1 className={styles.title}>About Journal.</h1>
        <p className={styles.subtitle}>
          A beautiful, client-side React blogging experience designed for simplicity and style.
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.imageBlock}>
          <img 
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800" 
            alt="Workspace" 
            className={styles.image}
          />
        </div>
        
        <div className={styles.textBlock}>
          <h2>Our Mission</h2>
          <p>
            Journal was created with a singular focus: to strip away the distractions of modern publishing platforms and provide a clean, editorial reading experience.
          </p>
          <p>
            This platform is entirely built using client-side React. All your posts, preferences, and interactions are gracefully saved in your local storage, ensuring lightning-fast performance without the need for a server.
          </p>
          
          <h2>Technology Stack</h2>
          <ul className={styles.list}>
            <li><strong>React.js</strong> for declarative UI components</li>
            <li><strong>React Router</strong> for seamless client-side navigation</li>
            <li><strong>CSS Modules</strong> for scalable, encapsulated styling</li>
            <li><strong>Lucide React</strong> for beautiful vector icons</li>
          </ul>

          <div className={styles.socials}>
            <a href="#" className={styles.socialLink}><Globe size={24} /></a>
            <a href="#" className={styles.socialLink}><MessageCircle size={24} /></a>
            <a href="#" className={styles.socialLink}><Mail size={24} /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
