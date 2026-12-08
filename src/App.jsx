import React, { useEffect } from 'react'
import Login from './component/Auth/Login'
import EmployeeDashboard from './component/Dashboard/EmployeeDashboard'
import AdminDashboard from './component/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'

const App = () => {
  useEffect(() => {
    setLocalStorage()
    getLocalStorage()
  
    
  }, [])
  
  return (
    <div className="  bg-[#1C1C1C] w-full">
       <Login/>
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </div>
  )
}

export default App
