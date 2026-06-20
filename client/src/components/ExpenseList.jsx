import React, { useContext, useEffect } from 'react';
import { GlobalContext } from '../context/GlobalState';

export default function ExpenseList() {
  const { transactions, getTransactions, loading } = useContext(GlobalContext);

  useEffect(() => {
    getTransactions();
  }, []);

  if(loading) return <h3>Loading expenses...</h3>;

  return (
    <div>
      <h3>History</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {transactions.map(t => (
          <li key={t._id} style={{ background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.12)', padding: '10px', margin: '10px 0', display: 'flex', justifyContent: 'space-between', borderRadius: '4px', borderRight: '5px solid #e74c3c' }}>
            <span>{t.text} <small style={{color: '#777'}}>({t.category})</small></span>
            <span>₹{t.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}