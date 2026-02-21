 import React from 'react'
 import { NavLink } from 'react-router-dom'
import { RiAccountBoxLine } from "react-icons/ri";
// import { AiFillPicture } from "react-icons/ai";
import { GrGallery } from "react-icons/gr";
// import { RiLockPasswordFill } from "react-icons/ri";
import { RiLockPasswordLine } from "react-icons/ri";
 import { CgProfile } from "react-icons/cg";
 // import { NavLink } from 'react-router-dom'
import { MdDelete } from "react-icons/md";


const UserSidebar = () => {
  return (
    <div className='h-[100%] w-[20%] bg-slate-900 px-4 py-8 shrink-0'>
        <ul>
            <li className='flex flex-col gap-2'> 
                <NavLink to="/user-profile" end 
                className={(obj)=>{
              let {isActive}=obj
              return `py-2 w-[100%] font-semibold  px-4 hover:bg-blue-800 rounded-lg flex items-center gap-2 ${isActive && "bg-blue-600"}`
            }}><span className='text-2xl'><RiAccountBoxLine /></span>My Account</NavLink>

                <NavLink to="/user-profile/update-picture" className={(obj)=>{
              let {isActive}=obj
              return `py-2 w-[100%] font-semibold  px-4 hover:bg-blue-800 rounded-lg flex items-center gap-2 ${isActive && "bg-blue-900"}`
            }}> <span><GrGallery /></span>Update Picture</NavLink>

                <NavLink to="/user-profile/update-profile" className={(obj)=>{
              let {isActive}=obj
              return `py-2 w-[100%] font-semibold  px-4 hover:bg-blue-800 rounded-lg flex items-center gap-2 ${isActive && "bg-blue-600"}`
            }}><span className='text-xl'><CgProfile /></span>Update Profile</NavLink>

               <NavLink to="/user-profile/update-password" className={(obj)=>{
              let {isActive}=obj
              return `py-2 w-[100%] font-semibold  px-4 hover:bg-blue-800 rounded-lg flex items-center gap-2 ${isActive && "bg-blue-600"}`
            }}><span className='text-lg'><RiLockPasswordLine /></span>Update Password</NavLink>
                
            </li>
          <li>
          <NavLink to="/user-profile/delete-user" className={(obj)=>{
           let {isActive}=obj
            return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-xl cursor-pointer hover:bg-red-800 ${isActive&&"bg-red-600"}`
            }}> <span><MdDelete /></span><span>Delete Account</span></NavLink>
            </li>

        </ul>
      
       
     
    </div>
  )
}

export default UserSidebar


