import axios from 'axios';
import { useEffect, useState } from 'react'
import "../styles/portal.css"
function Portal() {
    const[name,setName]=useState("student");
    const[user,setUser]=useState({})
    const token=localStorage.getItem("token");

    useEffect(()=>{
        async function getData(){
            try{
                const res=await axios("http://localhost:5000/api/student/portal",{
                    headers:{
                        "Authorization":`Bearer ${token}`
                    }
                });
                console.log(res.data);
                setUser(res.data);
                setName(res.data.name);
                
            }
            catch(err){
                console.log(err.message);
                console.log(err);
            }
        }
        getData();
    },[]);

  return (
    <div className='portal-container'>
      <h1>{name}'s portal</h1>
      <div className="student-data">
        <ul>
            <h2>{user.name}'s information</h2>
            
            <li>name:{user.name}</li>
            <li>email:{user.email}</li>
            <li>city:{user.city}</li>
            <li>course:{user.course}</li>
            <li>collage:{user.collage}</li>
        </ul>
        <img src={`http://localhost:5000/${user.profilePicPath}`} alt="" />
        </div>
        <div className="student-data">
            <img src={`http://localhost:5000/${user.profilePicPath}`} alt="" />
        <ul>
            <h2>{user.name}'s payment info</h2>
            <li>total payment:60000</li>
            <li>payment:{user.payment?user.payment:"pending"}</li>
            <li>due payment:{user.duePayment?user.duePayment:"pending"}</li>
            <li>payment Status:{user.paymentStatus}</li>
        </ul>
        </div>
        <div className="student-data">
        <ul>
            <h2>{user.name}'s marks</h2>
            <li>web devlopment:{user.webdevlopment?user.webdevlopment:"pending"}</li>
            <li>react:{user.react?user.react:"pending"}</li>
            <li>node js:{user.nodejs?user.nodejs:"pending"}</li>
            <li>javascript:{user.javascript?user.javascript:"pending"}</li>
            <li>mongodb:{user.mongoDb?user.mongoDb:"pending"}</li>
            <li>total marks:{user.webdevlopment+user.react+user.nodejs+user.javascript+user.mongoDb}</li>
            <li>percentage:{(user.webdevlopment+user.react+user.nodejs+user.javascript+user.mongoDb)*100/600}%</li>
        </ul>
        <img src={`http://localhost:5000/${user.profilePicPath}`} alt="" />
        </div>
      
    </div>
  )
}

export default Portal
