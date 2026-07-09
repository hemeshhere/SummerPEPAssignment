import React from 'react'
import AttendanceSignUp from '../components/AttendanceSignUp'
import { Link } from 'react-router-dom'

const attendance = () => {
  return (
    <div className='flex-2'>
        <h1 className='content-center'>Attendance</h1>
        <AttendanceSignUp/>
    </div>
  )
}

export default attendance