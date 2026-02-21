import React, { useState } from 'react'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import toast from 'react-hot-toast' 
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { __AUTH } from '../backend/FirebaseConfig';
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helpers/Spinner';



const Register = () => {
    let [togglePassword,setTogglePassword] = useState(false)
    let [toggleConfirmPassword,setToggleConfirmPassword] = useState(false)
    let navigate=useNavigate();
    let [isLoading,setIsLoading]=useState(false)
    let [data,setData] = useState({
        username:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    let {username,email,password,confirmPassword} = data;
    
    
    let handleChange = (e)=>{
        let value = e.target.value
        let key = e.target.name
        setData({...data,[key]:value})
    }

    let handleSubmit = async (e)=>{
        e.preventDefault()
        try{
          setIsLoading(true)
            if(password !== confirmPassword){
               toast.error("Confirm Password does not match") 
               setData({...data,confirmPassword:""})
            }else{
               let obj =  await createUserWithEmailAndPassword(__AUTH,email,password)
               let {user} = obj
               console.log(user);
               await updateProfile(user,{
                displayName:username,
                photoURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWyZH3zN3r-6EAd05Ta8Gt0S-HaPgAFxcQ9Q&s"
               })
               sendEmailVerification(user)
               toast("Verification link sent")
               toast.success("User registered")
               navigate("/auth/login")
               
            }

        }catch(error){

          toast.error(error.message.slice(21,error.message.length-2)); 
        }finally{
          setIsLoading(false)
        }
    }
  return (
    <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
        <div className='w-[30%] bg-slate-700 p-4 rounded-lg'>
            <header>
                <h1 className='text-center text-3xl'>REGISTER</h1>
            </header>
            <main className='p-2'>
                <form className='flex flex-col gap-2'onSubmit={handleSubmit}>
                    <div>
                    <label htmlFor="username" className='block text-xl'>Username:</label>
                    <input type="text" id='username' placeholder='Enter Username' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' onChange={handleChange} name='username' value={username} />
                    </div>
                    <div>
                    <label htmlFor="email" className='block text-xl'>Email:</label>
                    <input type="email" id='email' placeholder='Enter Email' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' onChange={handleChange} name='email' value={email} />
                    </div>
                    <div className='relative'>
                    <label htmlFor="password" className='block text-xl'>Password:</label>
                    <input type={togglePassword? "text":"password"} id='password' placeholder='Enter Password' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' onChange={handleChange} name='password' value={password} />
                    {togglePassword ? (<FaEye className='absolute top-10 right-3 cursor-pointer' 
                    onClick = {()=> setTogglePassword(!togglePassword)}/>):(<FaEyeSlash  className='absolute top-10 right-3 cursor-pointer' 
                    onClick={()=>setTogglePassword(!togglePassword)}/>)}
                    </div>
                    <div className='relative'>
                    <label htmlFor="confirm" className='block text-xl'>Confirm Password:</label>
                    <input type={toggleConfirmPassword? "text":"password"} id='confirm' placeholder='Confirm password' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2' onChange={handleChange} name='confirmPassword' value={confirmPassword}/>
                    {toggleConfirmPassword ? (<FaEye className='absolute top-10 right-3 cursor-pointer' 
                    onClick = {()=> setToggleConfirmPassword(!toggleConfirmPassword)}/>):(<FaEyeSlash  className='absolute top-10 right-3 cursor-pointer'
                    onClick={()=>setToggleConfirmPassword(!toggleConfirmPassword)}/>)}
                    </div>
                    {/* button */}
                    <div className='text-center my-2'>
                        <button className=' rounded-md p-2 bg-blue-600 py-2 cursor-pointer w-[100%] hover:bg-blue-800 text-xl'>Register</button>
                    </div>
                    
                    <div className='mt-2 text-center'>
                      <span>Already have an account? </span>
                      <NavLink to="/auth/login" className="text-blue-300"> Login</NavLink>
                    </div>
                </form>
            </main>

        </div>
        {/* <Spinner/> */}
        {isLoading && <Spinner/>}
    </section>
  )
}

export default Register