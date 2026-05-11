import React, { useEffect, useState } from 'react'
import "../styles/feesList.css"
import axios from 'axios';
function FeesList() {
    const[fee,setFee]=useState([]);
    useEffect(()=>{
        const getData=async()=>{
            try{
                const res=await axios.get("http://localhost:5000/api/admin/all-fees-data");
                console.log(res.data);
                setFee(res.data);
            }
            catch(err){
                console.log(err);
                console.log(err.message)
            }
        }
        getData();
    },[]);
  return (
    <div className='fees-container'>
      <div className="fees-data">
            <table>
            <tr>
                    <th>name</th>
                    <th>email</th>
                    <th>course</th>
                    <th>payment</th>
                    <th>due payment</th>
                    <th>total payment</th>
                    <th>payment status</th>
                </tr>
            {fee.map((ele,index)=>(
               
                <tr key={index}>
                    <td>{ele.name}</td>
                    <td>{ele.email}</td>
                    <td>{ele.course}</td>
                    <td>{ele.payment?ele.payment:"pending"}</td>
                    <td>{ele.duePayment?ele.payment:"pending"}</td>
                    <td>{ele.totalPayment?ele.totalPayment:60000}</td>
                    <td>{ele.paymentStatus}</td>
                </tr>
            ))}
            </table>
      </div>
    </div>
  )
}

export default FeesList
