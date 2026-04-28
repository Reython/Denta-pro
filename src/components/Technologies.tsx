import React from 'react';
import './Technologies.css';

const technologiesData = [
  {
    id: 1,
    name: '3D КТ-сканер Planmeca',
    description: 'Видим то, что не видно на обычном снимке. 100% точность диагноза.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
  },
  {
    id: 2,
    name: 'Микроскоп Leica',
    description: 'Точность до 0.01мм при лечении. Сохраняем зубы, которые другие удаляют.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80',
  },
  {
    id: 3,
    name: 'Лазер Biolase',
    description: 'Лечение без бормашины. Бескровная хирургия и быстрое заживление.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80',
  },
  {
    id: 4,
    name: 'CAD/CAM Cerec',
    description: 'Идеальная коронка за 1 визит, а не за 2 недели ожидания.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80',
  }
];

const Technologies: React.FC = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <h2 className="text-center">Оборудование, которому доверяют</h2>
        
        <div className="tech-scroll-container">
          {technologiesData.map((tech) => (
            <div key={tech.id} className="tech-card">
              <img src={tech.image} alt={tech.name} className="tech-image" />
              <div className="tech-content">
                <h3>{tech.name}</h3>
                <p>{tech.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
