import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
    <header className='h-[70px] w-[100%] bg-slate-800 shadow-2lg border-b-1 border-blue-700 sticky top-0 shadow-md z-10'>
      <article className='w-[95%] m-auto h-[100%] flex items-center justify-between  '>
        <Logo/>
        <Menu/>
      </article>
    </header>
  )
}

export default NavbarContainer
