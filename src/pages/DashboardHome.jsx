
import Sidebar from '../component/Sidebar'
import TopBar from '../component/TopBar'
import student1 from "../images/student1.jpg"
import fees1 from "../images/fees (2).jpg"
import due from "../images/due.jpg";
import feedback1 from "../images/feedback.jpg"
import "../styles/dash.css"
import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function DashboardHome() {
  const [student,setStudent]=useState("");
  const [feedback,setFeedback]=useState("");
  const [fee,setfee]=useState("");
  const [dueFee,setDueFee]=useState("");

  useEffect(()=>{
    const getData=async()=>{
      try{
        const res=await axios.get("http://localhost:5000/api/admin/dash");
        console.log(res.data);
        setStudent(res.data.totalStudent);
        setFeedback(res.data.totalFeedback);
        setfee(res.data.totalFees);
        setDueFee(res.data.due);
      }
      catch(err){
        console.log(err);
        console.log(err.message)
      }
        
    }
    getData();
  },[])
  return (
    <div>
      <Sidebar/>
      <TopBar/>
      <div className="dashboard-content">
        <div className="card">
          <img src={student1} alt="" />
          <p>total students:{student}</p>
          <button className='btn'><Link to="/dash/students"  className='a'>students...</Link></button>
        </div>
        <div className="card">
          <img src={fees1} alt="" />
          <p>total fees:{fee}</p>
          <button className='btn'><Link to="/dash/feesList"  className='a'>fees...</Link></button>
        </div>
        <div className="card">
          <img src={due} alt="" />
          <p>total due:{dueFee}</p>
          <button className='btn'><Link to="/dash/fees"  className='a'>update due...</Link></button>
        </div>
        <div className="card">
          <img src={feedback1} alt="" />
          <p>total feedbacks:{feedback}</p>
          <button className='btn'><Link to="/dash/feedback" className='a'>manage...</Link></button>
        </div>
      </div>
      <Outlet/>
    </div>
  )
}

export default DashboardHome
