import student2 from "../images/student2.jpg"
import fee from "../images/fees (2).jpg"
import fee1 from "../images/due.jpg"
import feedback from "../images/feedback.jpg";
import "../styles/home.css"

function Home() {
  return (
    <div className="home">
      <div className="top one">
        <div className="content">
          <h1>introduction</h1>
          A Student Management System is a modern web-based application designed to manage and organize student-related information in an efficient and secure manner. In educational institutions such as schools, colleges, coaching centers, and universities, maintaining student records manually can be time-consuming, difficult to manage, and prone to errors. The Student Management System solves these problems by providing a digital platform where administrators and students can access and manage information easily. The system helps store important details such as student names, email addresses, courses, cities, profile images, academic records, and feedback in a centralized database. By using this system, institutions can reduce paperwork, improve data accuracy, and save valuable time.
        </div>
        <img src={student2} alt="" />
      </div>
      <div className="top two">
        <img src={fee} alt="" />
        <div className="content">
          
          <h1>introduction</h1>
          Payment is one of the most important modules in a Student Management System because it helps manage student fee transactions in a secure and organized manner. Through the payment system, students can pay their tuition fees, examination fees, and other charges online without visiting the institution physically. The system records all payment details such as payment amount, transaction date, payment method, and payment status in the database. This helps administrators maintain accurate financial records and reduces the chances of errors in manual calculations. The payment feature also provides transparency because students can easily check their payment history and fee status at any time. Online payment functionality saves time, improves convenience, and makes the entire fee management process faster and more efficient. In modern educational institutions, a digital payment system is highly beneficial because it simplifies financial operations and improves overall management efficiency.
        </div>
        
      </div>
      <div className="top one">
        <div className="content">
          <h1>introduction</h1>
         Due Payment is an important feature in a Student Management System that helps educational institutions manage pending fees and payment records efficiently. This module keeps track of students who have not completed their fee payments and provides detailed information about the remaining amount, payment dates, and payment status. Administrators can easily view and manage all due payments without maintaining manual records, which saves time and reduces errors. Students can also check their pending fees and payment details through the system, making the process more transparent and convenient. The due payment feature improves financial management by ensuring accurate record keeping and timely fee collection. It also helps institutions send reminders for pending payments and maintain organized financial data. Overall, the due payment module increases efficiency, reduces paperwork, and simplifies fee management within the Student Management System.
        </div>
        <img src={fee1} alt="" />
      </div>
      <div className="top two">
        <img src={feedback} alt="" />
        <div className="content">
          <h1>introduction</h1>
         Feedback is an important feature in a Student Management System because it helps improve communication between students and administrators. Through the feedback section, students can share their opinions, suggestions, and experiences about courses, teachers, or the overall system. This information helps the institution understand the needs and problems of students and make necessary improvements. A proper feedback system also increases student engagement because students feel that their opinions are valued and considered. In this project, the feedback feature allows users to submit their responses easily through a simple and user-friendly interface. The feedback data is securely stored in the database and can be viewed by the administrator for analysis and decision-making. Overall, the feedback module plays a major role in improving the quality, efficiency, and performance of the Student Management System.</div>
        
      </div>
      
    </div>
  )
}

export default Home
