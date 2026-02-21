import { deleteUser } from 'firebase/auth'
import { deleteDoc, doc } from 'firebase/firestore'
import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { __DB } from '../../backend/FirebaseConfig'
import toast from 'react-hot-toast'

const DeleteUser = () => {
    let [text,setText]=useState("")
    let {authUser}=useContext(AuthContextAPI)
    let navigate =useNavigate()

    let handleChange=(e)=>{
        setText(e.target.value)
    }
    let handleSubmit=async(e)=>{
       e.preventDefault()
       console.log(text.toLowerCase().trim());
       
       try {

          if(text.toLowerCase().trim()==="delete account"){
            let user_collection=doc(__DB,"user_profile",authUser?.uid)
            await deleteUser(authUser)
            await deleteDoc(user_collection)
            toast.success("account deleted successfully")
            navigate("/auth/register")
          }
          
       } catch (error) {
        toast.error(error.message)
      
       }
    }
  return (
    <section className='h-[100%] w-[100%] flex items-center justify-center bg-slate-950'>
        <article className='min-h-[400px] w-[60%] bg-blue-950 rounded-xl p-4 shadow-lg shadow-slate-600'>
          <h2 className='text-center text-2xl'> delete account</h2>
          <form className='mt-6 flex flex-col gap-4' onSubmit={handleSubmit}>
            <div>
                <h3>Are You Sure you want to delete the account</h3>
                <h3>if,yes Enter Delete account!</h3>

            </div>
            <input 
            type='text' placeholder='delete account' className='outline-none w-full bg-white py-2 px-4 rounded-lg text-black ' name='text' onChange={handleChange}/>
          <button className='py-2 rounded-lg bg-red-500 cursor-pointer w-full mt-4  hover:bg-red-600'>Delete Account</button>
          </form>
        </article>
    </section>
  )
}

export default DeleteUser
