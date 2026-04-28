import React, { useState, useEffect } from 'react';
import './InstallmentCalculator.css';

const InstallmentCalculator: React.FC = () => {
  const [amount, setAmount] = useState<number>(50000);
  const [months, setMonths] = useState<number>(12);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);

  useEffect(() => {
    // We can calculate locally or call the API. Local calculation is faster and matches requirements.
    // GET /api/calculator/installment?amount=X&months=Y
    setMonthlyPayment(Math.round(amount / months));
  }, [amount, months]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
  };

  const formatPrice = (val: number) => {
    return val.toLocaleString('ru-RU') + ' ₽';
  };

  return (
    <section id="calculator" className="section">
      <div className="container">
        <h2 className="text-center">Рассчитай рассрочку без переплат</h2>
        
        <div className="calculator-wrapper">
          <div className="calc-controls">
            <div className="calc-group">
              <label>Сумма лечения</label>
              <div className="slider-value price">{formatPrice(amount)}</div>
              <input 
                type="range" 
                min="5000" 
                max="300000" 
                step="5000" 
                value={amount} 
                onChange={handleAmountChange}
                className="calc-slider"
              />
              <div className="slider-labels">
                <span>5 000 ₽</span>
                <span>300 000 ₽</span>
              </div>
            </div>

            <div className="calc-group">
              <label>Срок рассрочки</label>
              <div className="months-buttons">
                {[6, 12, 24].map((m) => (
                  <button 
                    key={m}
                    className={`btn-month ${months === m ? 'active' : ''}`}
                    onClick={() => setMonths(m)}
                  >
                    {m} мес
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="calc-result">
            <div className="result-item highlight">
              <span>Ежемесячный платёж:</span>
              <strong className="price">{formatPrice(monthlyPayment)}</strong>
            </div>
            <div className="result-item">
              <span>Итого выплат:</span>
              <strong className="price">{formatPrice(amount)}</strong>
            </div>
            <div className="result-item">
              <span>Переплата:</span>
              <strong className="price text-success">0 ₽</strong>
            </div>
            
            <p className="calc-note">
              Работаем с банками Сбер, Тинькофф, АТБ. Решение по рассрочке — за 5 минут прямо в клинике.
            </p>
            <button className="btn btn-primary w-100">Оформить рассрочку</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallmentCalculator;
