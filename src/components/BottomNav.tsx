import { Home, MessageCircle, User } from 'lucide-react';
import styles from './BottomNav.module.css';

export default function BottomNav() {
  return (
    <nav className={styles.nav}>
      <button type="button" className={`${styles.tab} ${styles.active}`}>
        <Home size={24} />
        <span>Home</span>
      </button>
      <button type="button" className={styles.tab} onClick={() => window.open('https://wa.me/256702370441', '_blank')}>
        <MessageCircle size={24} />
        <span>Chat</span>
      </button>
      <button type="button" className={styles.tab}>
        <User size={24} />
        <span>Profile</span>
      </button>
    </nav>
  );
}
