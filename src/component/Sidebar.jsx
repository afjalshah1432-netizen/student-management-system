
import { Link, useNavigate } from 'react-router-dom'
import "../styles/sidebar.css"
function Sidebar() {
    const navigate=useNavigate("");
  const handleClick=()=>{
      localStorage.removeItem("token");
      navigate("/login");
  }
    
  return (
    
    <div className='sidebar'>
        <div className="sideDiv">
            <Link to="/dash" className='a'>dashboard</Link>
            <Link to="/dash/students" className='a'>students</Link>
            <Link to="/dash/add-student" className='a'>add student</Link>
            <Link to="/dash/update-student" className='a'>update student</Link>
            <Link to="/dash/delete-student" className='a'>delete student</Link>
            <Link to="/dash/add-result" className='a'>add result</Link>
            <Link to="/dash/update-result" className='a'>update result</Link>
            <Link to="/dash/fees" className='a'>fees</Link>
            <Link to="/dash/feedback" className='a'>manage feedback</Link>
            <Link className='a' to="/login" onClick={handleClick}>logout</Link>
        </div>
    </div>
  )
}

export default Sidebar
