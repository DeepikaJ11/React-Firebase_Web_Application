import { updateProfile } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Spinner from '../../helpers/Spinner'
import toast from 'react-hot-toast'
import { AuthContextAPI } from '../../context/AuthContext'

const UpdatePicture = () => {
  let[picture,setPicture]=useState(null)
   let [preview,setPreview]=useState(null)
   let {authUser}=useContext(AuthContextAPI)
   let navigate=useNavigate()
   let [isLoading,setIsLoading]=useState(false)

  const handleChange=(e)=>{
    // console.dir(e.target.files[0]);
   let file=e.target.files[0]
   setPicture(file)
   if(file){
    let url=URL.createObjectURL(file)
    console.log(url);
    setPreview(url)
    
   }
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
      setIsLoading(true)
      if(!picture){
        toast.error("select a photo");
        return ;
      }else{
        const data=new FormData()
        data.append("file",picture)
        data.append("upload_preset","Innovators hub music")
        let response=await fetch("https://api.cloudinary.com/v1_1/dowtyhgts/image/upload",{
          method:"POST",
          body:data 
        })
        let result=await response.json()
        console.log(result);

        await updateProfile(authUser,{
          photoURL:result.url
        })
        toast.success("Photo updated")
        navigate("/user-profile")
        
      }
    } catch (error) {
      toast.error(error.message)
    }finally{
      setIsLoading(false)
    }
    
  }


  return (
    <section className='h-[100%] w-[100%] flex items-center justify-center bg-slate-950'>
      <article className='min-h-[300px] w-[40%] bg-blue-950 rounded-xl p-4 shadow-lg shadow-slate-600'>
        <h2 className='text-center text-2xl'>Upload Profile Picture</h2>
        <form className='flex flex-col gap-4 mt-4' onSubmit={handleSubmit}>
          <div className='m-auto w-32 h-32 bg-gray-700 rounded-full'>
           {preview ? <img src={preview} alt=''className='h-[100%] w-[100%] rounded-full'/>:<div className='h-[100%] w-[100%] rounded-full flex items-center justify-center'>No file selected</div>}
          </div>
          <label htmlFor='picture' className='block py-2 w-[100%]  text-center rounded-lg border-1 border-dotted'accept="image/*">Select a photo</label>
          <input type='file' id='picture' className='hidden' onChange={handleChange} name='picture'/>
          <button className='py-2 w-[100%] rounded-lg cursor-pointer bg-blue-700 hover:bg-blue-600'>Upload Photo</button>
        </form>

      </article>
      {isLoading && <Spinner/>}
    </section>
  )
}

export default UpdatePicture
