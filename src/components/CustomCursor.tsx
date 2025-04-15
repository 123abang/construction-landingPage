
import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.classList.contains('hoverable') ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    const handleMouseDown = () => {
      setIsClicking(true);
    };
    
    const handleMouseUp = () => {
      setIsClicking(false);
    };
    
    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Determine cursor styles based on state
  const cursorScale = isHovering ? 'scale-[2.0]' : 'scale-100';
  const cursorClick = isClicking ? 'scale-90' : '';
  const cursorVisibility = isHidden ? 'opacity-0' : 'opacity-100';

  return (
    <>
      {/* Main cursor */}
      <div 
        className={`fixed pointer-events-none z-50 transition-all ${cursorScale} ${cursorClick} ${cursorVisibility}`}
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`, 
          transform: `translate(-50%, -50%) ${isHovering ? 'scale(2)' : 'scale(1)'} ${isClicking ? 'scale(0.9)' : ''}` 
        }}
      >
        <div className="w-8 h-8 bg-construction-orange rounded-full mix-blend-difference"></div>
      </div>
      
      {/* Trailing cursor effect */}
      <div 
        className={`fixed pointer-events-none z-40 transition-all duration-300 ease-out ${cursorVisibility}`}
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`, 
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.1s, opacity 0.3s, width 0.3s, height 0.3s, border-radius 0.3s'
        }}
      >
        <div className="w-10 h-10 border-2 border-construction-orange rounded-full opacity-30"></div>
      </div>
    </>
  );
};

export default CustomCursor;
