import React from 'react';
import Hero from './components/Hero';
import Fears from './components/Fears';
import ToothMap from './components/ToothMap';
import InstallmentCalculator from './components/InstallmentCalculator';
import Doctors from './components/Doctors';
import Technologies from './components/Technologies';
import BeforeAfter from './components/BeforeAfter';
import AppointmentForm from './components/AppointmentForm';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <Hero />
      <Fears />
      
      <section className="section">
        <div className="container">
          <h2 className="text-center">Что мы лечим</h2>
          <ToothMap />
        </div>
      </section>

      <InstallmentCalculator />
      <Doctors />
      <Technologies />
      <BeforeAfter />
      <AppointmentForm />
      
      <footer style={{ background: '#1C1C2E', color: 'white', padding: '3rem 0', textAlign: 'center' }}>
        <div className="container">
          <p>© {new Date().getFullYear()} Denta Pro. Все права защищены.</p>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '1rem' }}>Новосибирск, ул. Красный проспект, 83</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
