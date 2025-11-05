import React, { useState } from 'react'
import { HiBars3BottomRight } from "react-icons/hi2";
import { HiMiniXMark } from "react-icons/hi2";
import MenuOverlay from './MenuOverlay';

function Header() {
    const [toggle,setToggle]=useState(false)
    const menuList=[
        {
            id:1,
            title:'HOME'
        },
        {
            id:1,
            title:'ABOUT'
        },
        {
            id:1,
            title:'SERVICE'
        },
        {
            id:1,
            title:'PORTFOLIO'
        },
        {
            id:1,
            title:'CONTACT'
        }
    ]
  return (
    <div className='flex justify-between items-center'>
      <div>
        <h2 className='text-[26px] font-bold text-white'>BADREDDINE 
            <span className='text-[#b8011b]'> HAJJI</span></h2>
      </div>
      <div className='hidden md:flex gap-4'>
        {menuList.map((item)=>(
            <div>
                <h2 className='text-[15px] text-white hover:border-[1px]
                 border-[#b8011b] rounded-full px-3 py-1 cursor-pointer'>{item.title}</h2>
            </div>
        ))}
        <h2 className='text-[15px] text-white border-[1px]
                 border-[#b8011b] rounded-full px-3 py-1 cursor-pointer 
                 hover:bg-gradient-to-r from-[#b8011b] to-[#98084C] '>Hire Me</h2>
      </div>
      <div className='md:hidden'>
        {!toggle? <HiBars3BottomRight onClick={()=>setToggle(!toggle)} 
        className='text-white text-[22px] cursor-pointer'/>
        :<HiMiniXMark onClick={()=>setToggle(!toggle)} 
        className='text-white text-[22px] cursor-pointer'/>}
        {toggle?<MenuOverlay/>:null}
       

      </div>
    </div>
  )
}

export default Header
