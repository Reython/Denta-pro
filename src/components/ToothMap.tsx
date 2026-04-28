import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import './ToothMap.css';

// 1-8 (top right), 9-16 (top left)
// 17-24 (bottom left), 25-32 (bottom right)
// Simple classification:
// Frontal: 6-11, 22-27
// Chewing: 1-5, 12-16, 17-21, 28-32
// Wisdom: 1, 16, 17, 32

const TOOTH_TYPES = {
  FRONTAL: 'Фронтальные',
  CHEWING: 'Жевательные',
  WISDOM: 'Зубы мудрости',
};

const getToothInfo = (id: number) => {
  if ([1, 16, 17, 32].includes(id)) {
    return {
      type: TOOTH_TYPES.WISDOM,
      services: 'Удаление, сложное удаление',
      description: 'Зубы мудрости часто требуют удаления из-за неправильного роста.',
    };
  }
  if ((id >= 6 && id <= 11) || (id >= 22 && id <= 27)) {
    return {
      type: TOOTH_TYPES.FRONTAL,
      services: 'Виниры, коронки, реставрация, отбеливание',
      description: 'Зона улыбки. Мы используем самые эстетичные материалы.',
    };
  }
  return {
    type: TOOTH_TYPES.CHEWING,
    services: 'Пломбы, коронки, имплантация, лечение каналов',
    description: 'Несут основную жевательную нагрузку. Важна прочность.',
  };
};

// Generate tooth positions in an arch
const generateArch = (isTop: boolean) => {
  const teeth = [];
  const startId = isTop ? 1 : 17;
  const radiusX = 150;
  const radiusY = 100;
  const centerX = 200;
  const centerY = isTop ? 120 : 180;

  for (let i = 0; i < 16; i++) {
    // Angle from 0 to PI
    const angle = Math.PI - (i / 15) * Math.PI;
    const x = centerX + Math.cos(angle) * radiusX;
    // Top jaw arcs upwards, bottom jaw arcs downwards
    const y = isTop 
      ? centerY - Math.sin(angle) * radiusY 
      : centerY + Math.sin(angle) * radiusY;
    
    teeth.push({
      id: startId + i,
      x,
      y,
      rotation: isTop ? (angle * 180 / Math.PI) - 90 : (angle * 180 / Math.PI) + 90
    });
  }
  return teeth;
};

const topTeeth = generateArch(true);
const bottomTeeth = generateArch(false);

const ToothMap: React.FC = () => {
  const [hoveredTooth, setHoveredTooth] = useState<number | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  const handleToothInteraction = (id: number) => {
    const info = getToothInfo(id);
    setSelectedGroup(info.type);
  };

  const selectedInfo = selectedGroup ? getToothInfo([1, 6, 2].find(id => getToothInfo(id).type === selectedGroup) || 1) : null;

  return (
    <div className="tooth-map-container">
      <div className="tooth-map-svg-wrapper">
        <svg viewBox="0 0 400 300" className="tooth-map-svg">
          {[...topTeeth, ...bottomTeeth].map((tooth) => {
            const info = getToothInfo(tooth.id);
            const isHovered = hoveredTooth === tooth.id;
            const isSelectedGroup = selectedGroup === info.type;
            
            return (
              <g
                key={tooth.id}
                transform={`translate(${tooth.x}, ${tooth.y}) rotate(${tooth.rotation})`}
                onMouseEnter={() => setHoveredTooth(tooth.id)}
                onMouseLeave={() => setHoveredTooth(null)}
                onClick={() => handleToothInteraction(tooth.id)}
                className="tooth-group"
              >
                <path
                  d="M-8,-12 C-12,-12 -12,-2 -12,2 C-12,8 -6,12 0,12 C6,12 12,8 12,2 C12,-2 12,-12 8,-12 C4,-12 0,-8 0,-8 C0,-8 -4,-12 -8,-12 Z"
                  className={`tooth-path ${isHovered ? 'hovered' : ''} ${isSelectedGroup ? 'selected' : ''}`}
                />
                {isHovered && (
                  <text y="-20" x="0" textAnchor="middle" className="tooth-number">
                    {tooth.id}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="tooth-map-hint">Наведите или кликните на зуб</div>
      </div>

      <div className="tooth-map-sidebar">
        {selectedInfo ? (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            key={selectedGroup}
            className="tooth-info-card"
          >
            <h3>{selectedInfo.type}</h3>
            <p className="tooth-desc">{selectedInfo.description}</p>
            
            <div className="services-list">
              <h4>Рекомендуемые услуги:</h4>
              <p>{selectedInfo.services}</p>
            </div>
            
            <button className="btn btn-primary btn-sm mt-4">Узнать стоимость</button>
          </motion.div>
        ) : (
          <div className="tooth-info-placeholder">
            <Info size={48} color="var(--cta)" opacity={0.5} />
            <p>Выберите группу зубов на схеме, чтобы узнать о доступных методах лечения</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToothMap;
