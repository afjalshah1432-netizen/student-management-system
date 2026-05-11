import React, { useEffect, useState } from 'react'
import "../styles/managefeedback.css"
import axios from 'axios';
function ManageFeedback() {
  const [feedback,setFeedback]=useState([]);
  useEffect(()=>{
    const getData=async()=>{
      try{
        const res=await axios.get("http://localhost:5000/api/admin/manage-feedback");
        console.log(res.data);
        setFeedback(res.data);
      }
      catch(err){
        console.log(err);
        console.log(err.message)
      }
    }
    getData();
  },[])
  return (
    <div className='feedback-container'>
      <div className="feedback">
        <table>
            <tr><th>name</th><th>email</th><th>course</th><th>category</th><th>message</th><th>rating(1-5)</th>
            </tr>
          {feedback.map((ele,index)=>(
            <tr key={index}>
              <td>{ele.name}</td>
              <td>{ele.email}</td>
              <td>{ele.course}</td>
              <td>{ele.category}</td>
              <td>{ele.message}</td>
              <td>{ele.rating}</td>
            </tr>
          ))}
          </table>
      </div>
    </div>
  )
}

export default ManageFeedback
