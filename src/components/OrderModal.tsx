import * as React from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';
import styles from './OrderModal.module.css';

interface OrderModalProps {
  category: string;
  location: string;
  onClose: () => void;
}

const OrderModal = ({ category, location, onClose }: OrderModalProps) => {
  const phoneNumber = '+256702370441';
  const message = `Hello! I would like to order a ${category} service${location ? ` near ${location}` : ''}.`;
  
  const handleWhatsApp = () => {
    const url = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className={styles.overlay} onClick={() => onClose()}>
      <div className={styles.modal} onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={() => onClose()}>
          <X size={20} />
        </button>
        
        <h2 className={styles.title}>Order {category}</h2>
        <p className={styles.subtitle}>Choose how you want to connect with our expert</p>
        
        <div className={styles.options}>
          <button className={`${styles.optionButton} ${styles.whatsapp}`} onClick={handleWhatsApp}>
            <MessageCircle size={24} />
            Contact via WhatsApp
          </button>
          
          <button className={`${styles.optionButton} ${styles.call}`} onClick={handleCall}>
            <Phone size={24} />
            Call Directly
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
