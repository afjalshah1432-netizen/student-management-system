import axios from 'axios';
import { useEffect, useState } from 'react'
import "../styles/feedback.css"
function Feedback() {
    const[result,setResult]=useState("");
    const token=localStorage.getItem("token");

    const[user,setUser]=useState({
        name:"",
        email:"",
        course:"",
        category:"",
        message:"",
        rating:""
    });
    const handleChange=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }
    useEffect(()=>{
        const getData=async()=>{
            const res=await axios.get("http://localhost:5000/api/student/portal",{
                headers:{
                    "Authorization":`Bearer ${token}` 
                }
            });
            console.log(res.data);
            setUser({...user,name:res.data.name,email:res.data.email,course:res.data.course})
        }
        getData();
    },[])
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:5000/api/student/feedback",user);
            console.log(res.data);
            setResult(res.data.msg);
        }
        catch(err){
            console.log(err);
            console.log(err.message)
        }
    }
  return (
    <div className='feedback'>
      <form action="" className="feedback-from" onSubmit={handleSubmit}>
        <h1>feedback</h1>
        <p className='result'>{result}</p>
        <label htmlFor="name">name</label>
        <input type="text" id="name" name="name" value={user.name} onChange={handleChange} placeholder='name'/>
        <label htmlFor="email">email</label>
        <input type="text" id="email" name="email" value={user.email} onChange={handleChange} placeholder='email'/>
        <label htmlFor="course">course</label>
        <input type="text" id="course" name="course" value={user.course} onChange={handleChange} placeholder='course' />
        <label htmlFor="category">category</label>
        <input type="text" id="category" name="category" value={user.category} onChange={handleChange} placeholder='category' />
        <label htmlFor="message">message</label>
        <input type="text" id="message" name="message" value={user.message} onChange={handleChange} placeholder='message' />
        <label htmlFor="rating">rating</label>
        <select name="rating" id="rating" value={user.rating} onChange={handleChange}>
            <option value="">select rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
        </select>
        <button>send feedback</button>
      </form>
    </div>
  )
}

export default Feedback
