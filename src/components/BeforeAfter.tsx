import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import './BeforeAfter.css';

const cases = [
  {
    id: 1,
    title: 'Керамические виниры',
    duration: '2 недели',
    price: 'от 120 000 ₽',
    before: 'https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?w=800&q=80',
    after: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80',
  },
  {
    id: 2,
    title: 'Отбеливание Zoom 4',
    duration: '1 час',
    price: '25 000 ₽',
    before: 'https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?w=800&q=80', // Using same for placeholder
    after: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80',
  }
];

const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCase, setActiveCase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('touchmove', onTouchMove);
    document.addEventListener('touchend', onMouseUp);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onMouseUp);
    };
  }, []);

  const currentCase = cases[activeCase];

  return (
    <section className="section">
      <div className="container">
        <h2 className="text-center">До / После</h2>
        
        <div className="before-after-wrapper">
          <div 
            className="slider-container"
            ref={containerRef}
          >
            <div className="image-after">
              <img src={currentCase.after} alt="После" />
              <div className="label-badge after-label">После</div>
            </div>
            
            <div 
              className="image-before" 
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img src={currentCase.before} alt="До" />
              <div className="label-badge before-label">До</div>
            </div>
            
            <div 
              className="slider-handle" 
              style={{ left: `${sliderPosition}%` }}
              onMouseDown={() => { isDragging.current = true; }}
              onTouchStart={() => { isDragging.current = true; }}
            >
              <ArrowLeftRight size={20} color="var(--primary)" />
            </div>
          </div>
          
          <div className="case-info">
            <div className="case-header">
              <h3>{currentCase.title}</h3>
              <div className="case-nav">
                {cases.map((_, idx) => (
                  <button 
                    key={idx}
                    className={`nav-dot ${idx === activeCase ? 'active' : ''}`}
                    onClick={() => setActiveCase(idx)}
                    aria-label={`Case ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="case-stats">
              <div className="stat">
                <span className="stat-label">Срок лечения:</span>
                <span className="stat-value">{currentCase.duration}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Стоимость:</span>
                <span className="stat-value">{currentCase.price}</span>
              </div>
            </div>
            <button className="btn btn-outline w-100">Хочу так же</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
