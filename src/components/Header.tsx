import { Wrench } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.logoContainer}`}>
        <div className={styles.logo}>
          <Wrench size={28} color="var(--primary)" />
          FIX<span>IT</span>
        </div>
      </div>
    </header>
  );
}
