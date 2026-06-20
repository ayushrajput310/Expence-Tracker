const express = require('express');
const router = express.Router();
const { getExpenses, addExpense } = require('../controllers/expensesController');

router
  .route('/')
  .get(getExpenses)
  .post(addExpense);

module.exports = router;