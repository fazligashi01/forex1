require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const cron = require('node-cron');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.get('/', (req,res)=>res.send({ ok:true }));

app.use('/auth', authRoutes);
app.use('/api', (req,res,next)=>{ req.pool = pool; next(); }, apiRoutes);

// cron për reminder çdo minutë (demo)
cron.schedule('* * * * *', async ()=>{
  const r = await pool.query("SELECT * FROM estimates WHERE reminder_date <= now() AND reminded IS NOT TRUE");
  for(const est of r.rows){
    console.log('Reminder for:', est.id, 'client:', est.client_id);
    await pool.query('UPDATE estimates SET reminded=true WHERE id=$1',[est.id]);
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Backend listening on', PORT));
