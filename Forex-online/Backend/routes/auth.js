const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

router.post('/login', (req,res)=>{
  const token = jwt.sign({user:'demo'}, process.env.JWT_SECRET||'changeme', {expiresIn:'7d'});
  res.json({token});
});

router.post('/register', (req,res)=>{
  res.status(501).json({error:'register not implemented in demo'});
});

module.exports = router;
