import { useState } from 'react';
import styles from './App.module.css';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import LocationInput from './components/LocationInput';
import BottomNav from './components/BottomNav';

function App() {
  const [location, setLocation] = useState<string>('');

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <Hero />
        <LocationInput location={location} setLocation={setLocation} />
        <CategoryGrid location={location} />
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
