const express = require('express');
const router = express.Router();

// clients
router.get('/clients', async (req,res)=>{
  const r = await req.pool.query('SELECT * FROM clients ORDER BY name');
  res.json(r.rows);
});
router.post('/clients', async (req,res)=>{
  const {name,email} = req.body;
  const r = await req.pool.query('INSERT INTO clients (name,email) VALUES ($1,$2) RETURNING *',[name,email]);
  res.json(r.rows[0]);
});

// invoices
router.get('/invoices', async (req,res)=>{
  const r = await req.pool.query('SELECT * FROM invoices ORDER BY created_at DESC');
  res.json(r.rows);
});
router.post('/invoices', async (req,res)=>{
  const {client_id,items,total} = req.body;
  const r = await req.pool.query('INSERT INTO invoices (client_id,items,total) VALUES ($1,$2,$3) RETURNING *',[client_id,items,total]);
  res.json(r.rows[0]);
});

// estimates
router.get('/estimates', async (req,res)=>{
  const r = await req.pool.query('SELECT * FROM estimates ORDER BY created_at DESC');
  res.json(r.rows);
});
router.post('/estimates', async (req,res)=>{
  const {client_id,items,total,reminder_date} = req.body;
  const r = await req.pool.query('INSERT INTO estimates (client_id,items,total,reminder_date) VALUES ($1,$2,$3,$4) RETURNING *',[client_id,items,total,reminder_date]);
  res.json(r.rows[0]);
});

module.exports = router;
