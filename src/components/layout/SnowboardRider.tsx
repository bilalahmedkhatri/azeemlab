import { FaSnowboarding } from 'react-icons/fa';
import styles from './SnowboardRider.module.css';

export function SnowboardRider({ onDark = false }: { onDark?: boolean }) {
  return <FaSnowboarding className={`${styles.rider} ${onDark ? styles.onDark : ''}`} aria-hidden="true" />;
}
