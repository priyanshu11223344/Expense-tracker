import React from 'react'
import { BrowserRouter as Router ,Routes,Route,Navigate } from 'react-router-dom'
import Login from "./pages/Auth/Login"
import SignUp from "./pages/Auth/SignUp"
import Home from "./pages/Dashboard/Home"
import Income from "./pages/Dashboard/Income"
import  Expense from "./pages/Dashboard/Expense"
import UserProvider from './context/userContext'
import { Toaster } from 'react-hot-toast'
const App = () => {
  return (
    <UserProvider>
    <div>
     <Router>
      <Routes>
        <Route path="/" element={<Root/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/signup" element={<SignUp/>}></Route>
        <Route path="/dashboard" element={<Home/>}></Route>
        <Route path="/income" element={<Income/>}></Route>
        <Route path="/expense" element={<Expense/>}></Route>
      </Routes>
     </Router>
    </div>
    <Toaster toastOptions={{
      className:"",
      style:{
        fontSize:'13px'
      },
    }}></Toaster>
    </UserProvider>
  )
}

export default App;
const Root=()=>{
  //check if token exits in local Storage
  const isAuthenticated=!!localStorage.getItem("token");
  //Redirect to dashboard if authenticated,otherwise to login
  return isAuthenticated?(
    <Navigate to="/dashboard"/>
  ):
  (<Navigate to="/login"/>);
};
