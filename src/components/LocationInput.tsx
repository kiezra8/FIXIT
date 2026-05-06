import { ChangeEvent } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import styles from './LocationInput.module.css';

interface LocationInputProps {
  location: string;
  setLocation: (loc: string) => void;
}

export default function LocationInput({ location, setLocation }: LocationInputProps) {
  const handleDetect = () => {
    // Simulate GPS detection
    setLocation('Kampala, Uganda');
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <MapPin className={styles.icon} size={20} />
        <input
          type="text"
          className={styles.input}
          placeholder="Enter your location..."
          value={location}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setLocation(e.target.value)}
        />
        <button 
          type="button"
          className={styles.detectButton} 
          onClick={handleDetect}
          aria-label="Detect Location"
          title="Detect Location"
        >
          <Navigation size={18} />
        </button>
      </div>
      {location && (
        <div className={styles.locationDisplay}>
          <MapPin size={14} /> Showing services near <span>{location}</span>
        </div>
      )}
    </div>
  );
}
