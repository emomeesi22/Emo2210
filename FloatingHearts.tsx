
import React, { useEffect, useState } from 'react';

interface FloatingItem {
  id: number;
  left: number;
  duration: number;
  size: number;
  type: 'heart' | 'butterfly' | 'sparkle';
  imageUrl: string;
  drift: string;
  rotation: string;
}

const APPLE_EMOJIS = {
  hearts: [
    'https://em-content.zobj.net/source/apple/354/red-heart_2764-fe0f.png',
    'https://em-content.zobj.net/source/apple/354/sparkling-heart_1f496.png',
    'https://em-content.zobj.net/source/apple/354/growing-heart_1f497.png',
    'https://em-content.zobj.net/source/apple/354/heart-with-ribbon_1f49d.png'
  ],
  butterflies: [
    'https://em-content.zobj.net/source/apple/354/butterfly_1f98b.png'
  ],
  sparkles: [
    'https://em-content.zobj.net/source/apple/354/sparkles_2728.png'
  ]
};

const FloatingHearts: React.FC = () => {
  const [elements, setElements] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      let type: 'heart' | 'butterfly' | 'sparkle' = 'heart';
      let pool = APPLE_EMOJIS.hearts;

      if (rand < 0.2) {
        type = 'butterfly';
        pool = APPLE_EMOJIS.butterflies;
      } else if (rand < 0.4) {
        type = 'sparkle';
        pool = APPLE_EMOJIS.sparkles;
      }

      const randomImage = pool[Math.floor(Math.random() * pool.length)];
      
      const newItem: FloatingItem = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: 8 + Math.random() * 10,
        size: type === 'butterfly' ? 25 + Math.random() * 20 : 20 + Math.random() * 25,
        type: type,
        imageUrl: randomImage,
        drift: `${(Math.random() - 0.5) * 250}px`,
        rotation: `${(Math.random() - 0.5) * 360}deg`,
      };

      setElements((prev) => [...prev.slice(-25), newItem]);
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <div
          key={el.id}
          className="floating-element"
          style={{
            left: `${el.left}%`,
            bottom: '-100px',
            animationDuration: `${el.duration}s`,
            // @ts-ignore
            '--drift': el.drift,
            '--rotation': el.rotation,
          }}
        >
          <img 
            src={el.imageUrl} 
            alt="emoji" 
            className={el.type === 'butterfly' ? 'butterfly-wing' : ''}
            style={{ 
              width: `${el.size}px`, 
              height: 'auto',
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
