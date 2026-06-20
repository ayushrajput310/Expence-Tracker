import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export default function AddExpense() {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      text,
      amount: parseFloat(amount),
      category
    }

    addTransaction(newTransaction);
    setText('');
    setAmount('');
  }

  return (
    <div>
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Description: </label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Groceries" required />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Amount (₹): </label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 250" required />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Category: </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Food">Food</option>
            <option value="Housing">Housing</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button type="submit" style={{ background: '#2ecc71', color: '#fff', border: '0', padding: '10px', width: '100%', cursor: 'pointer', borderRadius: '5px' }}>Add Transaction</button>
      </form>
    </div>
  );
}