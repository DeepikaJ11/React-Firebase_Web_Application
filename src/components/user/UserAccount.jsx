import React,{useState, useContext } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { NavLink } from 'react-router-dom'
import { UserContextAPI } from '../../context/UserContext'
import Spinner from '../../helpers/Spinner'

const UserAccount = () => {
  let {authUser} = useContext(AuthContextAPI)
  // let [profile,setProfile]=useState(null)
  let {userProfile,isLoading}=useContext(UserContextAPI)
  console.log(userProfile);
  
  return (
    <section className='h-[100%] w-[100%] flex items-center justify-center bg-slate-950 '>
      
      <article className='min-h-[300px] w-[40%] bg-blue-950 rounded-xl p-4 shadow-lg shadow-slate-600'>
          <header className='h-[110px] w-[100%] bg-slate-900 rounded-t-xl flex flex-col items-center'>
            <img src={authUser?.photoURL} className='h-24 w-24 rounded-full -mt-16' alt="" />
            <h2>{authUser?.displayName}</h2>
            <p>{authUser?.email}</p>
          </header>
          {userProfile ? <div className='mt-2'>
            <h2 className='text-xl text-emerald-500 font-semibold px-35'>Personal Info</h2>
            <article className='flex flex-wrap mt-2 gap-4'>
              <div className='w-[48%] bg-slate-900 py-2 px-4 rounded-lg '>
                <h3 className='text-emerald-500 font-semibold text-lg'>Phone Number</h3>
                <p>{userProfile?.phoneNumber}</p>
              </div>
              <div  className='w-[48%] bg-slate-900 py-2 px-4 rounded-lg '>
                <h3  className='text-emerald-500 font-semibold text-lg'>Date Of Birth</h3>
                <p>{userProfile?.dateOfBirth}</p>
              </div>
              <div className='w-[48%] bg-slate-900 py-2 px-4 rounded-lg '>
                <h3  className='text-emerald-500 font-semibold text-lg'>Language</h3>
                <p>{userProfile?.languages}</p>
              </div>
              <div  className='w-[48%] bg-slate-900 py-2 px-4 rounded-lg '>
                <h3  className='text-emerald-500 font-semibold text-lg'>Gender</h3>
                <p>{userProfile?.gender}</p>
              </div>
              <div  className='w-[100%] bg-slate-900 py-2 px-4 rounded-lg '>
                <h3  className='text-emerald-500 font-semibold text-lg'>Address</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>:<>
          <div className=' h-[150px] w-[100%] flex items-center justify-center flex-col gap-4'>
            <h2 className='text-lg'>User data is not present</h2>
            <NavLink to="/user-profile/update-profile" className="py-2 px-4 bg-blue-600 rounded-lg hover:bg-blue-700">Add user data</NavLink>
          </div>
          </>}
      </article>
      {isLoading && <Spinner/>}

    </section>
    
  )
}

export default UserAccount