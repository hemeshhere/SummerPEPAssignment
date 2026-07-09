import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate=useNavigate();  
  return (
    <div>
        <h1 className='text-center'>Portal</h1>
        <button onClick={() => navigate("/feedback")}>
            Feedback
        </button><br />

        <button onClick={() => navigate("/attendance")}>
            Attendance
        </button><br />

        <button onClick={() => navigate("/sports-enrollment")}>
            Sports Enrollment
        </button>
    </div>
  )
}

export default Home