import React from 'react';
import { GlobalProvider } from './context/GlobalState';
import BalanceBox from './components/BalanceBox';
import ExpenseList from './components/ExpenseList';
import AddExpense from './components/AddExpense';

function App() {
  return (
    <GlobalProvider>
      <div style={{ 
        maxWidth: '450px', 
        margin: '50px auto', 
        padding: '30px', 
        fontFamily: 'Arial, sans-serif',
        boxShadow: '0px 4px 15px rgba(0,0,0,0.1)',
        borderRadius: '10px',
        background: '#fff'
      }}>
        <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>
          💰 Expense Tracker
        </h2>
        
        {      }
        <BalanceBox />
        
        {      }
        <ExpenseList />
        
        <hr style={{ border: '0', height: '1px', background: '#eee', margin: '30px 0' }} />
        
        {      }
        <AddExpense />
        
      </div>
    </GlobalProvider>
  );
}

export default App;