import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './Fears.css';

const fearsData = [
  {
    id: 1,
    question: 'Больно ли лечить зубы у вас?',
    answer: 'Используем анестезию Ubistezin 4D — она работает даже при сильном воспалении. 99.4% пациентов не чувствуют боли. Если вы вдруг почувствуете дискомфорт — просто поднимите руку, и мы добавим анестезию.'
  },
  {
    id: 2,
    question: 'Не залечат ли лишнего?',
    answer: 'Мы делаем 3D КТ-снимок перед каждым сложным лечением. Врач показывает на большом экране, что именно мы лечим и почему это необходимо. Вы сами принимаете решение. Никакого давления и "скрытых" диагнозов.'
  },
  {
    id: 3,
    question: 'Это точно будет дорого?',
    answer: 'Первичный осмотр с 3D-снимком стоит всего 500 ₽. У нас действует рассрочка 0% на всё лечение без участия банков, прямо в клинике. Цены могут быть ниже только если экономить на материалах. Мы не экономим на вашем здоровье.'
  }
];

const Fears: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFear = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="section section-alt">
      <div className="container fears-container">
        <h2 className="text-center">Почему пациенты нас боялись — и почему перестали</h2>
        
        <div className="accordion-wrapper">
          {fearsData.map((fear) => (
            <div 
              key={fear.id} 
              className={`accordion-item ${openId === fear.id ? 'open' : ''}`}
            >
              <button 
                className="accordion-header" 
                onClick={() => toggleFear(fear.id)}
              >
                <h3>{fear.question}</h3>
                <span className="accordion-icon">
                  {openId === fear.id ? <ChevronUp /> : <ChevronDown />}
                </span>
              </button>
              
              <AnimatePresence>
                {openId === fear.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="accordion-content"
                  >
                    <p>{fear.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fears;
