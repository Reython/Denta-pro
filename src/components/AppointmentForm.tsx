import React, { useState } from 'react';
import './AppointmentForm.css';

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    preferred_time: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // POST /api/leads/create
      const response = await fetch('http://localhost:3001/api/leads/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          utm_source: 'website',
          utm_campaign: 'organic'
        })
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже.');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Проблема с соединением. Пожалуйста, позвоните нам.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="appointment" className="section appointment-section">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Заявка принята! Ждите звонка.</h2>
            <p>Мы перезвоним вам в течение 15 минут в рабочее время.</p>
            <div className="seo-trap">
              <p>Пока ждёте — читайте наш блог о здоровье зубов:</p>
              <a href="#blog" className="btn btn-outline mt-4">Перейти в блог</a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="section appointment-section">
      <div className="container">
        <div className="form-wrapper">
          <div className="form-content">
            <h2>Запишитесь на прием</h2>
            <p className="form-subtitle">Оставьте заявку, и мы перезвоним в течение 15 минут, чтобы подобрать удобное время.</p>
            
            <form onSubmit={handleSubmit} className="appointment-form">
              <div className="form-group">
                <label htmlFor="name">Имя</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="Как к вам обращаться?"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  required 
                  placeholder="+7 (999) 000-00-00"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Услуга</label>
                <select 
                  id="service" 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="">Выберите услугу (необязательно)</option>
                  <option value="Осмотр">Осмотр и консультация</option>
                  <option value="Лечение">Лечение кариеса</option>
                  <option value="Имплантация">Имплантация</option>
                  <option value="Отбеливание">Отбеливание</option>
                  <option value="Брекеты">Брекеты / Элайнеры</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="preferred_time">Удобное время для звонка</label>
                <select 
                  id="preferred_time" 
                  name="preferred_time"
                  value={formData.preferred_time}
                  onChange={handleChange}
                >
                  <option value="Утро">Утро (9:00 - 12:00)</option>
                  <option value="День">День (12:00 - 16:00)</option>
                  <option value="Вечер">Вечер (16:00 - 20:00)</option>
                  <option value="Любое время">В любое время</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Отправка...' : 'Перезвоните мне'}
              </button>
              
              <p className="privacy-note">
                Нажимая на кнопку, вы даете согласие на обработку персональных данных.
              </p>
            </form>
          </div>
          
          <div className="form-image">
            <img src="https://images.unsplash.com/photo-1598256989800-fea5ce5146f2?w=800&q=80" alt="Клиника Denta Pro" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
