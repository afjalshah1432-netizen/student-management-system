import { useEffect } from "react";
import { Navigate } from "react-router-dom";


function ProtectedPortal({children}) {
    
    const token=localStorage.getItem("token");
    const role=localStorage.getItem("role")
    useEffect(()=>{
        if(!token || role!=="student"){
           <Navigate to="/login"></Navigate>
        }
    },[])
  return children;
}

export default ProtectedPortal
