import React from 'react'
import { MdMenu } from "react-icons/md";
import {VscJersey} from "react-icons/vsc"
import {motion} from "framer-motion";


const NavbarMenu = [
    {
        id:1,
        title:"Home",
        link:"#"
    },
    {
        id:2,
        title:"Categories",
        link:"#"
    },
    {
        id:3,
        title:"Blog",
        link:"#"
    },
    {
        id:4,
        title:"About",
        link:"#"
    },
    {
        id:5,
        title:"Contact",
        link:"#"
    }  
]
const Navbar = () => {
    const [activeData, setActiveData] = React.useState(NavbarMenu[0]);
    const handleActiveData= (data) => {
      setActiveData(data);
  
    };
  return (
    <>
       <div className='bg-red-800 text-white py-8  font-varela' >
       <motion.nav
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:1 , delay:0.5}}
        className='container flex justify-between items-center'>
        {/*______Logo Section_____*/}
        <div>
            < a href='#' className='text-xl font-bold uppercase'>
               Jerseys / <span className='font-extralight text-white/70'>Stories</span>
            </a>
        </div>

        {/*______Menu Section_____*/}
        <div className='hidden md:block'>
            <ul className='flex items-center gap-5'>
            {NavbarMenu.map((item)=>(
                <li key={item.id}>
                    <a href={item.link} className='inline-block text-sm py-2 px-3 uppercase' >{item.title}</a>
                </li>
            ))}
            <button className='text-xl ps-14'>
                <VscJersey/>
            </button>
            </ul>
        </div>

        {/*______Mobile Hamburger Section_____*/}
        <div className='md:hidden'>
        <MdMenu  className='text-4xl'/>        
        </div>
    </motion.nav>

       </div>
    

    </>
    
  )
}

export default Navbar
