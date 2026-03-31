import { useState } from 'react'
import './App.css'
import ExpenseList from './Components/ExpenseList'
import ExpenseFilter from './Components/ExpenseFilter';
import ExpenseForm from './Components/ExpenseForm';

function App() {
  const [expenses, setExpenses] = useState([
    {id:1, description:"2 packs of sugar", amount:30, category:"groceries"},
    {id:2, description:"2 packs of whatever", amount:30, category:"groceries"},
    {id:3, description:"electricity", amount:30, category:"utilities"},
    {id:4, description:"spotify", amount:30, category:"entertain"},
    {id:5, description:"netflix", amount:30, category:"entertain"},
  ]);

  const addItem = (data) => {
    console.log(data)
    setExpenses(() => [...expenses,data])
  }

  const deleteItem = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  } 

  const filterItem = (cat) => {
    setExpenses(expenses.filter(expense => expense.category == cat))
  }

  return(
  <>
  <ExpenseForm addExpense =  {addItem}/>
  <ExpenseFilter filterItem={filterItem}/>
  <ExpenseList items = {expenses} deleteItem = {deleteItem}/>
  </>
  )
}
export default App
