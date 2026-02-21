import React from 'react'
import { RiAdminFill } from 'react-icons/ri'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-900 px-4 py-8 shrink-0'>
        <ul className='flex flex-col gap-2'>
            <li>
                <NavLink to="/" 
                end 
                className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-xl cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}> <span><RiAdminFill /></span><span>Dashboard</span></NavLink>
            </li>


            


        </ul>
    </div>
    
  )
}

export default Sidebar
