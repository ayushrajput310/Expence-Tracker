import React, { createContext, useReducer } from 'react';

const initialState = {
  transactions: [],
  error: null,
  loading: true
}


function appReducer(state, action) {
  switch(action.type) {
    case 'GET_TRANSACTIONS':
      return { ...state, loading: false, transactions: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t._id !== action.payload) };
    case 'TRANSACTION_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}


export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);


  async function getTransactions() {
    try {
      const res = await fetch('/api/v1/expenses');
      const result = await res.json();
      if(result.success) {
        dispatch({ type: 'GET_TRANSACTIONS', payload: result.data });
      }
    } catch (err) {
      dispatch({ type: 'TRANSACTION_ERROR', payload: err.message });
    }
  }

  async function addTransaction(transaction) {
    try {
      const res = await fetch('/api/v1/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });
      const result = await res.json();
      if(result.success) {
        dispatch({ type: 'ADD_TRANSACTION', payload: result.data });
      }
    } catch (err) {
      dispatch({ type: 'TRANSACTION_ERROR', payload: err.message });
    }
  }

  return (
    <GlobalContext.Provider value={{
      transactions: state.transactions,
      error: state.error,
      loading: state.loading,
      getTransactions,
      addTransaction
    }}>
      {children}
    </GlobalContext.Provider>
  );
}