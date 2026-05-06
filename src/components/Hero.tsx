import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

const slides = [
  {
    image: 'https://i.pinimg.com/736x/02/be/00/02be0044fe9059add0066b551cf3b758.jpg',
    title: 'Find Trusted Professionals Instantly',
    subtitle: 'Connecting you with verified experts for all your needs.'
  },
  {
    image: 'https://i.pinimg.com/1200x/88/c8/c3/88c8c326acfdb9e5e4861dafb68f4622.jpg',
    title: 'Fast Repairs at Your Doorstep',
    subtitle: 'Quick and reliable service right when you need it.'
  },
  {
    image: 'https://i.pinimg.com/1200x/9b/49/7d/9b497df3cd94d7872eb05882b52dc4d1.jpg',
    title: 'Book Skilled Experts Near You',
    subtitle: 'From plumbers to electricians, we have got you covered.'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.hero}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className={styles.overlay}>
            <h2 className={styles.title}>{slide.title}</h2>
            <p className={styles.subtitle}>{slide.subtitle}</p>
          </div>
        </div>
      ))}
      <div className={styles.dots}>
        {slides.map((_, index) => (
          <div
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
