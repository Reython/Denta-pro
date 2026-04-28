import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const [onlineCount, setOnlineCount] = useState(4);
  const [isHoveringDoctor, setIsHoveringDoctor] = useState(false);

  useEffect(() => {
    // Fake social proof updating every 30 seconds
    const interval = setInterval(() => {
      setOnlineCount(Math.floor(Math.random() * 6) + 3); // 3 to 8
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }
    })
  };

  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        {/* Left Column: Text & CTA */}
        <div className="hero-content">
          <motion.div 
            className="badge"
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            <Check size={16} /> Лицензия МЗ РФ
            <Check size={16} className="ml-2" /> Работаем с 2015
            <Check size={16} className="ml-2" /> 4 960 пациентов
          </motion.div>
          
          <motion.h1 
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Стоматология без боли в Новосибирске
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            Лечение под анестезией, которую вы не почувствуете. Современное оборудование. Честные цены.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            <a href="#appointment" className="btn btn-primary">Записаться онлайн</a>
            <a href="#calculator" className="btn btn-outline">Узнать стоимость</a>
          </motion.div>
        </div>

        {/* Right Column: Image & Interactions */}
        <div className="hero-image-wrapper">
          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onMouseEnter={() => setIsHoveringDoctor(true)}
            onMouseLeave={() => setIsHoveringDoctor(false)}
          >
            {/* The doctor photo we generated */}
            <img src="/doctor.png" alt="Илья Захаров - Главврач Denta Pro" className="hero-image" />
            
            {/* Hover Card */}
            <motion.div 
              className="doctor-hover-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isHoveringDoctor ? 1 : 0, y: isHoveringDoctor ? 0 : 20 }}
              transition={{ duration: 0.3 }}
            >
              <strong>Илья Захаров</strong>
              <span>Главврач | 14 лет опыта</span>
            </motion.div>
          </motion.div>

          {/* Floating Social Proof */}
          <motion.div 
            className="floating-social-proof"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <MessageCircle size={18} />
            <span>Сейчас онлайн {onlineCount} человек записываются</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
