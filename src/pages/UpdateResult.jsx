
import axios from 'axios'
import { useState } from 'react'
import "../styles/updateResult.css"

function UpdateResult() {
  const[result,setResult]=useState("");
  const [user,setUser]=useState({
    email:"",
    webdevlopment:0,
    react:0,
    nodejs:0,
    javascript:0,
    mongoDb:0
  })
  const handleChange=(e)=>{
    setUser({...user,[e.target.name]:e.target.value})
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    console.log(user);
    try{
      const res=await axios.post("http://localhost:5000/api/admin/update-result",user);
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
      <form action="" className='add-result' onSubmit={handleSubmit}>
        <p className="result">{result}</p>
        <h1>update result</h1>
        <label htmlFor="emai">email</label>
        <input type="text" id="email" name="email" placeholder='email' value={user.email} onChange={handleChange}/>
        <label htmlFor="webdevlopment">web devlopment marks:</label>
        <input type="number" min="0" max="100" id="webdevlopment" name='webdevlopment' placeholder='web devlopment marks' value={user.webdevlopment} onChange={handleChange}/>
        <label htmlFor="react">react marks:</label>
        <input type="number" min="0" max="100" id="react" name="react" placeholder='react marks' value={user.react} onChange={handleChange}/>
        <label htmlFor="nodejs">node js marks:</label>
        <input type="number" min="0" max="100" id="nodejs" name="nodejs" placeholder='node js marks' value={user.nodejs} onChange={handleChange}/>
        <label htmlFor="javascript">javascript marks:</label>
        <input type="number" min="0" max="100" id="javascript" name="javascript" placeholder='javascript marks' value={user.javascript} onChange={handleChange}/>
        <label htmlFor="mongoDb">mongodb marks:</label>
        <input type="number" min="0" max="100" id="mongoDb" name="mongoDb" placeholder='mongodb marks' value={user.mongoDb} onChange={handleChange} />
        <button>update result</button>
      </form>
    </div>
  )
}

export default UpdateResult
