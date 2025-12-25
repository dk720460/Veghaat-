import React, { useEffect, useState } from 'react';
import { useApp } from '../state/AppContext';

export const CartAnimation = () => {
  const { animationQueue } = useApp();
  
  // Target coordinates (Bottom Center where the Circular Cart is)
  // Assuming window width/height. We approximate the bottom center.
  // CSS calc(50vw - 25px) for center X, and bottom 40px for Y.
  const targetX = window.innerWidth / 2; 
  const targetY = window.innerHeight - 50; 

  return (
    <>
      {animationQueue.map((item) => {
        return (
          <FlyingImage 
            key={item.id} 
            src={item.image} 
            startX={item.startX} 
            startY={item.startY} 
            targetX={targetX}
            targetY={targetY}
          />
        );
      })}
    </>
  );
};

const FlyingImage = ({ src, startX, startY, targetX, targetY }: any) => {
  const [style, setStyle] = useState<React.CSSProperties>({
    left: `${startX}px`,
    top: `${startY}px`,
    transform: 'scale(1) translate(-50%, -50%)',
  });

  useEffect(() => {
    // Trigger the move immediately after mount
    requestAnimationFrame(() => {
      setStyle({
        left: `${targetX}px`,
        top: `${targetY}px`,
        transform: 'scale(0.2) translate(-50%, -50%)', // Shrink as it falls
      });
    });
  }, [targetX, targetY]);

  return (
    <img 
      src={src} 
      className="flying-item"
      style={style}
      alt="" 
    />
  );
};