
import { Link, Navigate } from 'react-router-dom'
import "../styles/navbar.css"
function Navbar() {
  const role=localStorage.getItem("role");
  const handleClick=()=>{
    if(role!=="admin"){
      <Navigate to="/login"></Navigate>
    }
  }
  return (
    <nav className='navbar'>
      <div className="logo">Student management System</div>
      <div className="navdiv">
        <Link to="/" className='a'>home</Link>
        <Link to="/register" className='a'>register</Link>
        <Link to="/login" className='a'>login</Link>
        <Link to="/dash" className='a' onClick={handleClick}>dashboard</Link>
        <Link to="/portal" className='a'>portal</Link>
        <Link to="/feedback" className='a'>feedback</Link>
      </div>
    </nav>
  )
}

export default Navbar
