'use client';

import React from 'react';

interface Stat {
  title: string;
  label: string;
  icon?: React.ReactNode;
}

interface StatsCounterProps {
  stats: Stat[];
  title?: string;
  subtitle?: string;
  className?: string;
  darkMode?: boolean;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({
  stats,
  title,
  subtitle,
  className = '',
  darkMode = false,
}) => {
  return (
    <section className={`py-20 ${darkMode ? 'bg-gradient-to-br from-neutral-dark to-gray-900 text-white' : 'bg-neutral-light'} ${className}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {(title || subtitle) && (
            <div className="text-center mb-16">
              {title && (
                <h2 className={`font-heading text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-neutral-dark'}`}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <StatItem key={index} stat={stat} darkMode={darkMode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatItem: React.FC<{ stat: Stat; darkMode: boolean }> = ({ stat, darkMode }) => {
  return (
    <div className="text-center min-w-0">
      {stat.icon && (
        <div className="text-4xl mb-4 flex justify-center">
          {stat.icon}
        </div>
      )}
      <div className="text-2xl md:text-4xl font-bold mb-2 text-accent break-words">
        {stat.title}
      </div>
      <div className={`text-base md:text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        {stat.label}
      </div>
    </div>
  );
};
