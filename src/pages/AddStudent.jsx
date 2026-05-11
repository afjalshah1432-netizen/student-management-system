import axios from 'axios';
import React, { useState } from 'react'
import "../styles/addStudent.css"
function AddStudent() {
  const[result,setResult]=useState("");
  const [file,setFile]=useState(null);
    const[user,setUser]=useState({
        name:"",
        email:"",
        password:"",
        course:"",
        collage:"",
        city:""
    });
    const handleChange=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        let fdata=new FormData();
        fdata.append("name",user.name);
        fdata.append("email",user.email);
        fdata.append("password",user.password);
        fdata.append("city",user.city);
        fdata.append("course",user.course);
        fdata.append("collage",user.collage);
        fdata.append("file",file);

        async function sendData(){
          try{
            const res=await axios.post("http://localhost:5000/api/admin/add-student",fdata);
            console.log(res.data);
            setResult(res.data.msg);
          }
          catch(err){
            console.log(err);
            console.log(err.message);
          }
        }
        sendData();
    }
    const handleFile=(e)=>{
      setFile(e.target.files[0]);
    }
  return (
    <div className='student-conatainer'>
      <form action="" onSubmit={handleSubmit} className='add-student'>
        <h1>add student</h1>
        <p className="result">{result}</p>
        <label htmlFor="name">name</label>
        <input type="text" name="name" placeholder='name' value={user.name} onChange={handleChange}/>
        <label htmlFor="email">email</label>
        <input type="email" name="email" value={user.email} id="email" placeholder='email' onChange={handleChange}/>
        <label htmlFor="password">password</label>
        <input type="password" name="password" value={user.password} id="password" placeholder='password' onChange={handleChange}/>
        <label htmlFor="course">course</label>
        <input type="text" id="course" name="course" value={user.course} placeholder='course' onChange={handleChange}/>
        <label htmlFor="city">city</label>
        <input type="text" id="city" name="city" value={user.city} onChange={handleChange} placeholder='city'/>
        <label htmlFor="collage">collage name</label>
        <input type="text" id="collage" name="collage" value={user.collage} onChange={handleChange} />
        <label htmlFor="file">profile pic</label>
        <input type="file" name="file" id="file" onChange={handleFile}/>
        <button>add student</button>
      </form>
    </div>
  )
}

export default AddStudent
