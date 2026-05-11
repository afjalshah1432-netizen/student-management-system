import axios from 'axios';
import { useEffect, useState } from 'react'
import "../styles/students.css"
function Students() {
  const [name,setName]=useState("");
  const [user,setUser]=useState([]);
  const handleChange=(e)=>{
    setName(e.target.value);
  }
  
  
      const getData=async()=>{
      try{
        const res=await axios.get("http://localhost:5000/api/admin/students?page=1&limit=5&search="+name+"");
        console.log(res.data);
        setUser(res.data.data);
      }
      catch(err){
        console.log(err);
        console.log(err.message);
      }
    }
    useEffect(()=>{
      getData();
    },[])
  return (
    <div className='students-container'>

      <div className="input-box">
        <label htmlFor="name">enter a Name:</label>
        <input type="text" id="name" name="name" placeholder='name' value={name} onChange={handleChange} onKeyUp={getData}/>
      </div>
      

        {user.map((ele,index)=>(
          <div className='student-data'>
          <ul key={index}>
            <li>name:{ele.name}</li>
            <li>email:{ele.email}</li>
            <li>city:{ele.city}</li>
            <li>course:{ele.course}</li>
            <li>collage:{ele.collage}</li>
          </ul>
          <img src={`http://localhost:5000/${ele.profilePicPath}`} alt="image" />
          </div>
        ))}

    </div>
  )
}

export default Students
