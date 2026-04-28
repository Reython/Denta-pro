import express from 'express';
import db from '../db.js';

const router = express.Router();

// Lead pipeline:
// POST /api/leads/create -> save to DB -> mock Telegram -> mock Email -> set next_callback_at
router.post('/leads/create', (req, res) => {
  const { name, phone, service, preferred_time, utm_source, utm_campaign } = req.body;

  try {
    // Insert into DB
    const insertLead = db.prepare(`
      INSERT INTO patients_leads 
      (name, phone, service, preferred_time, status, utm_source, utm_campaign, next_callback_at)
      VALUES (?, ?, ?, ?, 'new', ?, ?, datetime('now', '+15 minutes'))
    `);
    
    const result = insertLead.run(name, phone, service, preferred_time, utm_source, utm_campaign);
    
    // Telegram Mock
    console.log(`
[TELEGRAM MOCK]
🦷 Новая заявка Denta Pro!
👤 ${name} | 📞 ${phone}
🔧 Услуга: ${service || 'Не указана'} | ⏰ Удобно: ${preferred_time || 'Любое время'}
📊 Источник: ${utm_source || 'direct'} / ${utm_campaign || '-'}
    `);

    // Email Mock
    console.log(`[EMAIL MOCK] To: ${name} (${phone}) - Мы получили вашу заявку. В течение 15 минут с вами свяжется администратор.`);

    res.status(201).json({ success: true, leadId: result.lastInsertRowid, message: 'Заявка принята!' });
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Installment calculator
// GET /api/calculator/installment?amount=X&months=Y
router.get('/calculator/installment', (req, res) => {
  const amount = parseFloat(req.query.amount);
  const months = parseInt(req.query.months, 10);

  if (isNaN(amount) || isNaN(months) || months <= 0) {
    return res.status(400).json({ error: 'Invalid amount or months' });
  }

  const monthly = Math.round(amount / months);
  
  res.json({
    monthly,
    total: amount,
    overpay: 0
  });
});

// GET /api/reviews
router.get('/reviews', (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 6;
  
  try {
    const stmt = db.prepare('SELECT * FROM reviews ORDER BY rating DESC, created_at DESC LIMIT ?');
    const reviews = stmt.all(limit);
    res.json({ reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin: /admin/leads
router.get('/admin/leads', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM patients_leads ORDER BY created_at DESC');
    const leads = stmt.all();
    res.json({ leads });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
