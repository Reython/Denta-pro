import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS patients_leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    service TEXT,
    preferred_time TEXT,
    status TEXT DEFAULT 'new',
    utm_source TEXT,
    utm_campaign TEXT,
    callback_attempts INTEGER DEFAULT 0,
    next_callback_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialty TEXT NOT NULL,
    experience_years INTEGER,
    procedures_count INTEGER,
    bio TEXT,
    photo_url TEXT,
    is_active INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    price_from INTEGER,
    price_to INTEGER,
    duration_min INTEGER,
    description TEXT,
    is_popular INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_name TEXT,
    doctor_id INTEGER,
    treatment_type TEXT,
    rating INTEGER,
    text TEXT,
    photo_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(doctor_id) REFERENCES doctors(id)
  );
`);

// Seed data if empty
const doctorCount = db.prepare('SELECT COUNT(*) as count FROM doctors').get().count;
if (doctorCount === 0) {
  const insertDoctor = db.prepare('INSERT INTO doctors (name, specialty, experience_years, procedures_count, bio, photo_url) VALUES (?, ?, ?, ?, ?, ?)');
  insertDoctor.run('Илья Захаров', 'Имплантолог-хирург', 14, 3200, 'Специализируется на сложных случаях имплантации и костной пластики.', 'doctor-1.jpg');
  insertDoctor.run('Светлана Кириллова', 'Эндодонтист', 9, 1500, 'Лечение каналов под микроскопом. Спасет даже безнадежный зуб.', 'doctor-2.jpg');
  insertDoctor.run('Роман Власов', 'Ортодонт', 7, 600, 'Брекеты, элайнеры. Создает идеальные улыбки без боли.', 'doctor-3.jpg');
  insertDoctor.run('Алина Смирнова', 'Хирург', 8, 2000, 'Удаление зубов мудрости, синуслифтинг. Легкая рука.', 'doctor-4.jpg');
}

export default db;
