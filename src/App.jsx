import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Navbar from "./component/Navbar"
import ErrorPage from "./pages/ErrorPage"
import Dashboard from "./pages/Dashboard"
import Portal from "./pages/Portal"
import AddStudent from "./pages/AddStudent"
import UpdateStudent from "./pages/UpdateStudent"
import DeleteStudent from "./pages/DeleteStudent"
import AddResult from "./pages/AddResult"
import UpdateResult from "./pages/UpdateResult"
import ManageFeedback from "./pages/ManageFeedback"
import Students from "./pages/Students"
import Fees from "./pages/Fees"
import DashboardHome from "./pages/DashboardHome"
import Feedback from "./pages/Feedback"
import FeesList from "./pages/FeesList"
import ProtectedDash from "./secure routes/ProtectedDash"
import ProtectedPortal from "./secure routes/ProtectedPortal"
function App() {
 
  return (
    <>
    <div className="back"></div>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dash" element={<ProtectedDash><Dashboard/></ProtectedDash>}>
      <Route path="" element={<DashboardHome/>}/>
      <Route path="add-student" element={<AddStudent/>}/>
      <Route path="update-student" element={<UpdateStudent/>}/>
      <Route path="delete-student" element={<DeleteStudent/>}/>
      <Route path="add-result" element={<AddResult/>}/>
      <Route path="update-result" element={<UpdateResult/>}/>
      <Route path="students" element={<Students/>}/>
      <Route path="fees" element={<Fees/>}/>
      <Route path="feedback" element={<ManageFeedback/>}/>
      <Route path="feesList" element={<FeesList/>}/>
      </Route>
      <Route path="/portal" element={<ProtectedPortal><Portal/></ProtectedPortal>}/>
      <Route path="/feedback" element={<Feedback/>}/>
      <Route path="*" element={<ErrorPage/>}/>
    </Routes>
    </>
  )
}

export default App
