import axios from 'axios';
import React, { useState } from 'react'
import "../styles/fee.css"
function Fees() {
  const[result,setResult]=useState("");
  const[user,setUser]=useState({
    email:"",
    password:"",
    payment:0,
    paymentStatus:""
  });
  const handleChange=(e)=>{
    setUser({...user,[e.target.name]:e.target.value});
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
      const res=await axios.post("http://localhost:5000/api/admin/fees",user);
      console.log(res.data)
      setResult(res.data.msg);
    }
    catch(err){
      console.log(err);
      console.log(err.message);
    }
  }
  return (
    <div className='fees-container1'>
      <form action="" className='fees1' onSubmit={handleSubmit}>
        <h1>payments</h1>
        <p className='result'>{result}</p>
        <label htmlFor="email">email</label>
        <input type="text" name="email" value={user.email} onChange={handleChange} placeholder='name' id="name"/>
        <label htmlFor="password">password</label>
        <input type="password" name="password" value={user.password} onChange={handleChange} placeholder='password' id="password" />
        <label htmlFor="payment">payment</label>
        <input type="number" name="payment" id="payment" value={user.payment} onChange={handleChange} placeholder='payment' id="payment" mim="0" max="60000"/>
       <label htmlFor="payment-status">payment status</label>
       <select name="paymentStatus" id="payment-status" value={user.paymentStatus} onChange={handleChange}>
        <option value="">select status</option>
        <option value="done">done</option>
        <option value="not-done">not done</option>
        </select> 
        <button>update payment</button>
      </form>
      
    </div>
  )
}

export default Fees
