import React from 'react';
import manutd from "../../assets/manutd.png";
import realmadrid from "../../assets/realmadrid.png";
import acmilan from "../../assets/acmilan.png";
import {FaWhatsapp} from "react-icons/fa";
import {AnimatePresence, delay, easeInOut, easeOut, motion} from "framer-motion";

const fadeUp = (delay) => {
  return{
    hidden: {
      opacity:0,
      y:0,
      scale:0.5,
    },
    show: {
      opacity:1,
      y:0,
      scale:1,
      transition:{
        duration:0.5,
        delay:delay,
        ease: easeInOut,
      },
 
    },
    exit:{
      opacity:0,
      scale:0.5,
      y:50,
      transition:{
        duration:0.5,
        ease: easeInOut,
    }
  }
}
}
const jerseyData = [
    {
        id:1,
        image:manutd,
        title:"Manchester United Jersey",
        price:"Rs 899",
        model:"2024-25 Home Kit",
        bgColor:"#8b5958",
        description:"Lorem ipsum dolor sit amet siuu cr7 lm10 san iker.ipsam ,sapeinte"
    },
    {
      id:2,
      image:realmadrid,
      title:"Real Madrid Jersey",
      price:"Rs 899",
      model:"2024-25 Home Kit",
      bgColor:"#8b5958",
      description:"Lorem ipsum dolor sit amet siuu cr7 lm10 san iker.ipsam ,sapeinte"
  },
  {
    id:3,
    image:acmilan,
    title:"AC Milan Jersey",
    price:"Rs 899",
    model:"2023-24 Third Kit",
    bgColor:"#8b5958",
    description:"Lorem ipsum dolor sit amet siuu cr7 lm10 san iker.ipsam ,sapeinte"
}
]
const Hero = () => {
  const [activeData, setActiveData] = React.useState(jerseyData[0]);
  const handleActiveData= (data) => {
    setActiveData(data);

  };
  return (
    <>
    <section className='bg-brandDark text-white font-varela'>
      <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[700px]">
        {/*md:grid-cols-2 should be 2 if any other value the website will not be responsive*/}
        {/*____Jersey Info____*/}
       <div className='flex flex-col justify-center py-14 md:py-0 xl:max-w-[500px]' >
          <div className='space-y-5 text-center md:text-left '>
      <AnimatePresence mode='wait'>    
            <motion.h1 key={activeData.id} 
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="show"
            exit="exit"
            className='text-3xl lg:text-6xl font-bold font-varela'>{activeData.title}</motion.h1>
</AnimatePresence>
      <AnimatePresence mode='wait'>
            <motion.p key={activeData.id}
            variants={fadeUp(0.4)}
            initial="hidden"
            animate="show"
            exit="exit"
            className='text-sm leading-loose text-white/80'>{activeData.description}</motion.p>
</AnimatePresence>
      <AnimatePresence mode='wait'>
        
            <motion.button key={activeData.id}
            variants={fadeUp(0.3)} 
            initial="hidden"
            animate="show"
            exit="exit"
           style={{backgroundColor:activeData.bgColor}}
           className='px-4 py-2 inline-block font-normal rounded-sm'>
         Buy and Try
         </motion.button>

      </AnimatePresence>

            

         {/*_____Jersey List Separator*/}
         <div className='flex items-center justify-center md:justify-start gap-4 !mt-24'>
          <div className='w-20 h-[1px] bg-white'></div>
          <p className='uppercase text-sm'>Top Jersies For You</p>
          <div className='w-20 h-[1px] bg-white'></div>
         </div>
            {/*_____Jersey List Switcher*/}
            <div className='grid grid-cols-4 gap-22'>
              {jerseyData.map((item) =>{
                return(
                  <div key={item.id}
                  onClick={()=>handleActiveData(item)}
                   className='grid grid-cols-2 place-items-center cursor-pointer'>
                    <div>
                    <img src={item.image} alt="" className='w-[200px]' />
                    </div>
                    <div className='space-y-2'>
                    <p className='text-base font-bold'>{item.price}</p>
                    <p className='text-sm font-normal text-ellipsis'>{item.model}</p>
                    </div>
                  </div>
                )
              })}
            </div>
      </div>
        </div>

        {/*____Hero Image____*/}
       
          
   
        <div className='flex flex-col justify-end items-center'>
          <AnimatePresence mode='wait'>
          <motion.img key={activeData.id}
          variants={fadeUp(0.4)}
          initial={{opacity:0,scale:0.9, y:100 }}
          animate={{opacity:1,scale:1, y:0}}
          transition={{duration:0.4,delay:0.2,ease:easeOut}}
          exit={{opacity:0,scale:0.9,y:100,
            transition:{
              duration:0.2,
            },
          }}      
          src={activeData.image} className='  w-[300px] md:[400px] xl:w-[550px] ' alt='' />

          </AnimatePresence>
          
        </div>

        {/*____Whatsapp Icon____*/}    
        <div >
          <a href=''>
            <FaWhatsapp className='text-3xl text-white
           fixed right-10 hover:rotate-[360deg] duration-500
            z-[99999] mix-blend-difference '/>
          </a>
        </div>
     </div>
    </section>
    </>
  )
}

export default Hero
