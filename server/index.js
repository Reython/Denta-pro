import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import db from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Cron Job '*/5 * * * *' (Every 5 minutes)
cron.schedule('*/5 * * * *', () => {
  console.log('Running callback reminder cron job...');
  
  // Find leads that need a callback
  // status='new', next_callback_at <= NOW(), callback_attempts < 3
  const stmt = db.prepare(`
    SELECT * FROM patients_leads 
    WHERE status = 'new' 
      AND datetime(next_callback_at) <= datetime('now') 
      AND callback_attempts < 3
  `);
  
  const leads = stmt.all();
  
  for (const lead of leads) {
    // Send Telegram reminder (mock)
    console.log(`[TELEGRAM MOCK] ⚠️ Перезвони ${lead.name} ${lead.phone}! (попытка ${lead.callback_attempts + 1}/3)`);
    
    // Update attempts and next callback time (+2 hours)
    const updateStmt = db.prepare(`
      UPDATE patients_leads 
      SET callback_attempts = callback_attempts + 1,
          next_callback_at = datetime('now', '+2 hours')
      WHERE id = ?
    `);
    updateStmt.run(lead.id);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
