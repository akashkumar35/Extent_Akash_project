import React from 'react'
import img1 from "../../src/Images/Logo.png"
import { Link, useNavigate } from 'react-router-dom'
import { IoMdMenu } from "react-icons/io";
import { useState } from 'react';

function Header() {
const menu = [
    {
        title:"HOME",
        link:"/"
    },
    {
        title:"EVENTS",
        link:"/"
    },
    {
        title:"PODCASTS",
        link:"/podcast"
    },
    {
        title:"ABOUT",
        link:"aboutus"
    }
]

const navigate = useNavigate()

const handlelink =(lin)=>{
navigate(lin)
}

const [open, setOpen] = useState(false);

  return (
    <>
    
    <div className=' bg-black'>
    <div>
        <div className='flex justify-between items-center'>
            <div className='w-[80%]'>
            <img src={img1} className=''/>
            </div>


<div className=' w-[20%] '>
    <div className='flex justify-between max-sm:hidden'>
    {menu.map((items,index)=>{
        return(
            <p className='text-[white] cursor-pointer  text-[14px]' key={index} onClick={()=>handlelink(items.link)}>{items.title}</p>
        )
    })}
    </div>
    <div className='w-[100%] flex justify-end ' >
    <IoMdMenu className='text-white text-[30px] sm:hidden'  onClick={() => setOpen(true)} />
    </div>
   
</div>



        </div>

    </div>
    </div>

    <div
        className={`fixed top-0 left-0 h-full w-64 sm:hidden  bg-white z-50
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          onClick={() => setOpen(false)}
          className="p-3 text-right w-full font-bold"
        >
          ✕
        </button>

        <ul className="flex flex-col gap-4 p-4">
          {menu.map((item, index) => (
            <li key={index}>
              <Link
                to={item.link}
                onClick={() => setOpen(false)}
                className="block text-lg font-semibold hover:text-blue-600"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Header
