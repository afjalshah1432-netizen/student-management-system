import { useEffect } from "react";
import { Navigate } from "react-router-dom";


function ProtectedDash({children}) {
    const token=localStorage.getItem("token");
    const role=localStorage.getItem("role");
    

    useEffect(()=>{
        if(!token || role!=="admin"){
            <Navigate to="/login"></Navigate>
        }
    },[])

  return children;
}

export default ProtectedDash
