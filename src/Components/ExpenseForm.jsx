import React from 'react';
import {useForm} from "react-hook-form"

const ExpenseForm = ({addExpense}) => {
    const {register, handleSubmit,  reset, formState :{errors}}=useForm()


  return (
    <form action="" className="mb-5" onSubmit={handleSubmit((data) => {
        addExpense(data);
        reset()
    })}>
        <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <input id="description" type="text" className="force-control" {...register("description", {minLength:6, required:true})}/>
            {errors.description?.type=="required" && <p className="text-danger">This field is required</p>}
            {errors.description?.type=="minLength" && <p>This field requires at least 6 characters</p>}
        </div>

        <div className="mb-3">
            <label htmlFor="amount" className="form-label">Amount</label>
            <input id="amount" type="number" className="force-control" {...register("amount")}/>
            {errors.amount?.type=="required" && <p className="text-danger">This field is required</p>}
        </div>

        <div className="mb-3">
            <label htmlFor="description" className="form-label">category</label>
            <select name="" id="" className="form-select" {...register("category", {required:true})}>
                <option value=""></option>
                <option value="utilities">utilities</option>
                <option value="entertain">entertain</option>
                <option value="groceries">groceries</option>
            </select>
            {errors.category?.type=="required" && <p className="text-danger">This field is required</p>}

        </div>

        <button className="btn btn-primary">Submit</button>
    </form>
  )
}

export default ExpenseForm