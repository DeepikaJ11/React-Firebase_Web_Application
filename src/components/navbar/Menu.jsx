import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContextAPI } from '../../context/AuthContext'
import { signOut } from 'firebase/auth'
import { __AUTH } from '../../backend/FirebaseConfig'
import { UserContextAPI } from '../../context/UserContext'
import Spinner from '../../helpers/Spinner'

const Menu = () => {
  let {authUser}=useContext(AuthContextAPI)//to use the global data
  let {userProfile,isLoading}=useContext(UserContextAPI)
  let navigate =useNavigate()

  const logout=async()=>{
    try{ 
    await signOut(__AUTH)
    toast.success("Loged out")
    navigate("/auth/login")
    }catch (error){
      toast.error(error.message)
    }
  }
  return (
    <aside>
         <ul className="text-[17px] flex gap-3 items-center">
        {userProfile?.role === "admin" && authUser && (
           <li >
           <NavLink to="/admin" className={(obj)=>{
             let {isActive}=obj
             return ` py-2 px-4 rounded-[20px] font-semibold cursor-pointer hover:bg-blue-300 ${isActive && "bg-blue-600"}`


           }}>Admin</NavLink></li>
        )}

            <li >
            <NavLink to="/" className={(obj)=>{
              let {isActive}=obj
              return ` py-2 px-4 rounded-[20px] font-semibold cursor-pointer hover:bg-blue-300 ${isActive && "bg-blue-600"}`


            }}>Home</NavLink></li>
       
        {authUser? (<><li>
        <button onClick={logout} className='py-2 px-4 rounded-[20px] font-semibold cursor-pointer hover:bg-blue-300'>Logout</button>
        </li>
        <li> <NavLink to="/user-profile">
          <img src={authUser.photoURL} alt='' className='h-[40px] w-[40px] rounded-3xl'/>
        </NavLink></li>
        
        </>):<> 
        <li >
            <NavLink to="/auth/Login" className={(obj)=>{
              let {isActive}=obj
              return ` py-2 px-4 rounded-[20px] font-semibold cursor-pointer hover:bg-blue-300 ${isActive && "bg-blue-600"}`}}
>Login</NavLink></li>
         
            <li >
            <NavLink to="/auth/Register" className={(obj)=>{
              let {isActive}=obj
              return ` py-2 px-4 rounded-[20px] font-semibold cursor-pointer hover:bg-blue-300 ${isActive && "bg-blue-600"}`}}
>Register</NavLink></li>
        
        </>}
        </ul>
        {isLoading && <Spinner/>}
    </aside>
  )
}

export default Menu