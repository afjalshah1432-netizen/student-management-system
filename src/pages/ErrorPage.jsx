
import { Link } from "react-router-dom"
function ErrorPage() {
  return (
    <div className="error-page">
      <h1>erorr page</h1>
      <p>back to home <Link to="/">click</Link></p>
    </div>
  )
}

export default ErrorPage
