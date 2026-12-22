import type { CSSProperties } from 'react';
import { FaRegSnowflake } from 'react-icons/fa';
import styles from './SiteLayout.module.css';

const variation = (index: number, salt: number) => {
  let value = Math.imul(index + 1, 374761393) + Math.imul(salt, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
};

export function Snowfall({ variant, onDark = false }: { variant: 'header' | 'footer'; onDark?: boolean }) {
  const count = variant === 'header' ? 12 : 24;

  return (
    <div className={`${styles.snowfall} ${variant === 'header' ? styles.headerSnow : styles.footerSnow} ${onDark ? styles.snowOnDark : ''}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const duration = variant === 'header' ? 5 + variation(index, 2) * 5 : 10 + variation(index, 2) * 9;
        const style = {
          '--snow-left': `${((index + variation(index, 1) * 0.8) / count) * 100}%`,
          '--snow-size': `${variant === 'header' ? 8 + variation(index, 3) * 6 : 10 + variation(index, 3) * 7}px`,
          '--snow-duration': `${duration}s`,
          '--snow-delay': `-${variation(index, 4) * duration}s`,
          '--snow-drift': `${(variation(index, 5) - 0.5) * 80}px`,
          '--snow-opacity': `${0.3 + variation(index, 6) * 0.4}`,
        } as CSSProperties;

        return <FaRegSnowflake key={index} className={styles.snowflake} style={style} />;
      })}
    </div>
  );
}
