
import { Outlet } from 'react-router-dom'
import Sidebar from '../component/Sidebar'
import Navbar from '../component/Navbar'

function Dashboard() {
  return (
    <div>
    <Navbar/>
    <Sidebar/>
      <Outlet/>
    </div>
  )
}

export default Dashboard
