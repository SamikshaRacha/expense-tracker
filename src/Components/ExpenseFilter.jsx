import React from 'react'

const ExpenseFilter = ({filterItem}) => {
  return (
    <select name="" id="" className="form-select mb-3" onChange={(event) => filterItem(event.target.value)}>
        <option value=""></option>
        <option value="utilities">utilities</option>
        <option value="entertain">entertain</option>
        <option value="groceries">groceries</option>
    </select>

  )
}

export default ExpenseFilter