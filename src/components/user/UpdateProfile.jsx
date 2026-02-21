import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { doc, setDoc } from 'firebase/firestore'
import toast from 'react-hot-toast'
import { __DB } from '../../backend/FirebaseConfig'
import { UserContextAPI } from '../../context/UserContext'
import { useNavigate } from 'react-router-dom'
import Spinner from '../../helpers/Spinner'

const UpdateProfile = () => {
  let {authUser}=useContext(AuthContextAPI)
  let {userProfile}=useContext(UserContextAPI)
 let [isLoading,setIsLoading]=useState(false)
 let navigate=useNavigate()


  let [data,setData]=useState({
    phoneNo: userProfile?.phoneNumber,
    dob: userProfile?.dateOfBirth,
    languages: userProfile?.languages,
    gender:userProfile?.gender,
    address:userProfile?.address
  })
  let {phoneNo,dob,languages,gender,address}=data
  let handleChange=(e)=>{
         let key=e.target.name 
         let value=e.target.value 
         setData({...data,[key]:value})
  }
  let handleSubmit=async(e)=>{
    e.preventDefault()
    // console.log(data)
    let {displayName,email,photoURL,uid}=authUser
    let payload={
          name:displayName,
          email:email,
          photo:photoURL,
          id:uid,
          phoneNumber:phoneNo,
          dateOfBirth:dob,
          gender:gender,
          languages:languages,
          address:address,
          role:"user"
    }
    // console.log(payload);
    try{
      setIsLoading(true)
    console.log(payload);
   let user_collection= doc(__DB,"user_profile",uid)
   await setDoc(user_collection,payload)
    
    // let user_collection=doc(__DB,"user_profile",uid)

    // await setDoc(user_collection,payload)

    toast.success("Details upload")
    navigate("/user-profile")


    }catch(error){
        toast.error(error.message)
    }finally{
      setIsLoading(false)
    }
    
   }
  return (
   <section className='h-[100%] w-[100%] flex items-center justify-center bg-slate-950'>
    <article className='min-h-[400px] w-[60%] bg-blue-950 rounded-xl p-4 shadow-lg shadow-slate-600'>
 <h2 className='text-center text-2xl'>Upload Profile Data</h2>
 <form className='mt-8 flex flex-col gap-4' onSubmit={handleSubmit}>

 <article className='flex gap-5 '>
 <div className='flex flex-col w-[48%] gap-2'>
    <label htmlFor='phoneNo' className='block text-[18px]'>Phone number</label>
    <input type='tel' id='phoneNo' placeholder='Enter Phone Number' className='outline-none bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='phoneNo' value={phoneNo}/>
  </div>

  <div className='flex flex-col w-[48%] gap-2'>
    <label htmlFor='dob' className='block text-[18px]'>Date Of Birth</label>
    <input type='date' id='dob' placeholder='Enter Date of birth' className='outline-none bg-white py-2 px-4 rounded-lg text-black'onChange={handleChange} name='dob' value={dob}/>
  </div>
 </article>

 <article className='flex gap-5 '>
 <div className='flex flex-col w-[48%] gap-2'>
    <label htmlFor='lang' className='block text-[18px]'>Language</label>
    <input type='text' id='lang' placeholder='Enter Language' className='outline-none bg-white py-2 px-4 rounded-lg text-black'onChange={handleChange} name='languages' value={languages}/>
  </div>

  <div className='flex flex-col w-[48%] gap-2'>
    <label htmlFor='' className='block text-[18px]'>Gender</label>
    <div className=' flex gap-3 font-semibold'>
      <input type="radio"  onChange={handleChange} name='gender' value="Male" checked={gender==="Male"}/><span>Male</span>
      <input type="radio"  onChange={handleChange} name='gender' value="Female"checked={gender==="Female"}/><span>Female</span>
      <input type="radio"  onChange={handleChange} name='gender' value="Others" checked={gender==="Others"}/><span>Others</span>
    </div>
  </div>
 </article>

 <article className='flex  gap-5 '>
 <div className='flex flex-col w-[100%] gap-2'>
    <label htmlFor='address' className='block text-[18px]'>Address</label>
    <textarea id='address' placeholder='Enter Address' className='outline-none  bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='address' value={address}/>
  </div>
 </article>

 <article >
 <div className="text-center">
      <button className="h-[40px] bg-blue-600 w-[100%] py-2  mt-2 rounded-md cursor-pointer hover:bg-blue-800 font-semibold text-lg">Submit</button>
        </div>
 </article>


 </form>
    </article>
    {isLoading && <Spinner/>}
   </section>
  )
}

export default UpdateProfile
