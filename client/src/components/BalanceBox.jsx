import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export default function BalanceBox() {
  const { transactions } = useContext(GlobalContext);

 
  const total = transactions
    .reduce((acc, item) => (acc += item.amount), 0)
    .toFixed(2);

  return (
    <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', margin: '20px 0', textAlign: 'center' }}>
      <h4>Total Expense</h4>
      <h1 style={{ color: '#e74c3c' }}>₹{total}</h1>
    </div>
  );
}