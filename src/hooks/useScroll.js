import { useEffect, useState } from 'react';

export const useScroll = () => {
  const [scrollPosition, setScrollPosition] = useState({
    x: 0,
    y: 0,
    direction: 'up',
    lastY: 0
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const direction = currentY > scrollPosition.lastY ? 'down' : 'up';
      
      setScrollPosition({
        x: window.scrollX,
        y: currentY,
        direction,
        lastY: currentY
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollPosition.lastY]);

  return scrollPosition;
};