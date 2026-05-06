import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import styles from './CategoryGrid.module.css';
import { OrderModal } from './OrderModal';

interface Category {
  id: number;
  title: string;
  description: string;
  image: string;
}

const categories: Category[] = [
  {
    id: 1,
    title: 'Car Mechanic',
    description: 'Expert repair and maintenance for your vehicle.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Motorcycle Mechanic',
    description: 'Professional bike servicing and repairs.',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Plumber',
    description: 'Fixing leaks, pipes, and all plumbing issues.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Electrician',
    description: 'Safe and reliable electrical installations and repairs.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Builder',
    description: 'Professional construction and renovation services.',
    image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Appliance Repair Technician',
    description: 'Fixing fridges, washing machines, and more.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 7,
    title: 'Carpenter',
    description: 'Custom furniture and woodwork repairs.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 8,
    title: 'Painter',
    description: 'Interior and exterior painting services.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185138a04b9?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 9,
    title: 'AC Technician',
    description: 'Installation and maintenance of AC units.',
    image: 'https://images.unsplash.com/photo-1635048424329-a9bfb146d7aa?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 10,
    title: 'Cleaner',
    description: 'Deep cleaning for homes and offices.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
  }
];

interface CategoryGridProps {
  location: string;
}

export const CategoryGrid = ({ location }: CategoryGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section className={styles.grid}>
      {categories.map((category) => (
        <div key={category.id} className={styles.card}>
          <img src={category.image} alt={category.title} className={styles.image} loading="lazy" />
          <div className={styles.content}>
            <h3 className={styles.title}>{category.title}</h3>
            <p className={styles.description}>{category.description}</p>
            <button className={styles.orderButton} onClick={() => setSelectedCategory(category.title)}>
              <ShoppingCart size={16} />
              Order Now
            </button>
          </div>
        </div>
      ))}

      {selectedCategory && (
        <OrderModal 
          category={selectedCategory} 
          location={location} 
          onClose={() => setSelectedCategory(null)} 
        />
      )}
    </section>
  );
};

export default CategoryGrid;
