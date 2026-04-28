import React from 'react';
import './Doctors.css';

const doctorsData = [
  {
    id: 1,
    name: 'Илья Захаров',
    specialty: 'Имплантолог-хирург',
    experience: '14 лет',
    procedures: '3 200 имплантаций',
    bio: 'Специализируется на сложных случаях имплантации и костной пластики.',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80',
  },
  {
    id: 2,
    name: 'Светлана Кириллова',
    specialty: 'Эндодонтист',
    experience: '9 лет',
    procedures: 'Лечение под микроскопом',
    bio: 'Спасет даже безнадежный зуб. Ювелирная точность в лечении каналов.',
    photo: 'https://images.unsplash.com/photo-1594824436998-d4465cdfb42e?w=400&q=80',
  },
  {
    id: 3,
    name: 'Роман Власов',
    specialty: 'Ортодонт',
    experience: '7 лет',
    procedures: '600+ пациентов',
    bio: 'Брекеты, элайнеры. Создает идеальные улыбки без боли.',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
  },
  {
    id: 4,
    name: 'Алина Смирнова',
    specialty: 'Хирург',
    experience: '8 лет',
    procedures: 'Легкая рука',
    bio: 'Удаление зубов мудрости, синуслифтинг. Пациенты говорят, что у нее золотые руки.',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
  }
];

const Doctors: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="text-center">Врачи, которым доверяют</h2>
        
        <div className="doctors-grid">
          {doctorsData.map((doc) => (
            <div key={doc.id} className="doctor-card">
              <div className="doctor-photo-wrapper">
                <img src={doc.photo} alt={doc.name} className="doctor-photo" />
                <div className="doctor-hover">
                  <p>{doc.bio}</p>
                  <button className="btn btn-primary btn-sm">Записаться к врачу</button>
                </div>
              </div>
              <div className="doctor-info">
                <h3>{doc.name}</h3>
                <p className="specialty">{doc.specialty}</p>
                <div className="doctor-stats">
                  <span>Стаж: {doc.experience}</span>
                  <span>•</span>
                  <span>{doc.procedures}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
