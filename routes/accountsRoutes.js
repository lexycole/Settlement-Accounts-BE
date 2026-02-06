const express = require('express');
const router = express.Router();
const { getAllAccounts } = require('../models/accountModel');

router.get('/accounts', (req, res) => {
  const accounts = getAllAccounts();
  res.json(accounts);
});

module.exports = router;