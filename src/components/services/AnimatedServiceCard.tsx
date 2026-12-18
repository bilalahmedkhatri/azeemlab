'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import styles from './AnimatedServiceCard.module.css';

type AnimatedServiceCardProps = {
  children: ReactNode;
  className?: string;
  index?: number;
};

export function AnimatedServiceCard({ children, className = '', index = 0 }: AnimatedServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layers = card.querySelectorAll<HTMLElement>(`.${styles.orb}`);
    const timeline = gsap.timeline({ repeat: -1, yoyo: true, paused: true });
    timeline.to(layers[0], { xPercent: 26, yPercent: -18, rotation: 18, duration: 8 + index % 3, ease: 'sine.inOut' }, 0);
    timeline.to(layers[1], { xPercent: -22, yPercent: 24, rotation: -14, duration: 10 + index % 4, ease: 'sine.inOut' }, 0);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) timeline.play();
      else timeline.pause();
    }, { rootMargin: '80px' });
    observer.observe(card);

    return () => {
      observer.disconnect();
      timeline.kill();
    };
  }, [index]);

  return (
    <div ref={cardRef} className={`${styles.card} ${className}`} data-variant={index % 6}>
      <span className={`${styles.orb} ${styles.orbOne}`} aria-hidden="true" />
      <span className={`${styles.orb} ${styles.orbTwo}`} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
