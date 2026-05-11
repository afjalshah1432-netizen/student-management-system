import axios from 'axios';
import  { useState } from 'react'
import "../styles/deleteStudent.css"

function DeleteStudent() {
  const[result,setResult]=useState("");
  const[user,setUser]=useState({
    email:"",
    password:"",
    status:""
  })
  const handleChange=(e)=>{
    setUser({...user,[e.target.name]:e.target.value});
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    console.log(user);
    try{
      const res=await axios.post("http://localhost:5000/api/admin/delete-student",user);
      console.log(res.data);
      setResult(res.data.msg);
    }
    catch(err){
      console.log(err);
      console.log(err.message);
    }
  }
  return (
    <div className='student-container'>
      <form action="" className='delete-student' onSubmit={handleSubmit}>
        <h1>delete student</h1>
        <p className="result">{result}</p>
        <label htmlFor="email">email</label>
        <input type="text" id="email" name="email" value={user.email} onChange={handleChange}/>
        <label htmlFor="password">password</label>
        <input type="password" id="password" name="password" value={user.password} onChange={handleChange}/>
        <label htmlFor="status">are you sure?</label>
        <select name="status" id="status" value={user.status} onChange={handleChange}>
          <option value="">choose status</option>
          <option value="yes">yes</option>
          <option value="no">no</option>
        </select>
        <button>delete</button>
      </form>
    </div>
  )
}

export default DeleteStudent
