import { useState, useEffect } from 'react'
import './App.css'
import ExpenseForm from './ExpenseForm.jsx'
import ExpenseList from './ExpenseList.jsx'

function App() {

  const [expenses, setExpenses] = useState(()=>{
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses ((prev) => [...prev, expense] )
  }
  
  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id != id) )
  }

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="app-container">
		<h1>💰 Expenses</h1>

		<ExpenseForm onAddExpense={addExpense} />
		<h3 className="total">Total Expense : ₹{totalExpense.toFixed(2)}</h3> <br />
    <ExpenseList expenses={expenses} onDelete={deleteExpense} />
		
	</div>
  )
}

export default App
