import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-80">
        <h1 className="text-2xl font-bold text-center mb-6">
          Portal
        </h1>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/feedback")}
            className="bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
          >
            Feedback
          </button>

          <button
            onClick={() => navigate("/attendance")}
            className="bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
          >
            Attendance
          </button>

          <button
            onClick={() => navigate("/sports-enrollment")}
            className="bg-blue-500 text-white p-3 rounded hover:bg-blue-600"
          >
            Sports Enrollment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;