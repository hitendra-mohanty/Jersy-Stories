import React from 'react';
import file from "../../assets/file.png"
import {motion} from "framer-motion"

const Banner = () => {
  return (
    <>
      <section>
        <div className='contianer bg-orange-200 py-14 grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 gap-12 '>
        {/*Banner Image*/}
        <div>
            <motion.img
            initial={{opacity:0,x:-100}}
            animate={{opacity:1,x:0,rotate:0}}
            transition={{duration:0.8,delay:0.2,ease:"easeInOut"}}
            src={file} alt='' className='w-[700px] md:w-[800px] '/>
        </div>
        {/*Banner Text Info */}
        <div className='flex flex-col justify-center'>
            <div className='text-center md:text-left space-y-6 lg:max-w-[450px]'>
                <motion.h1
               /* variants={fadeUp(0.7)}*/
                initial="hidden"
                whileInView="show"
                className='text-3xl lg:text-4xl font-semibold font-poppins'>
                    The Latest Jersies With The Latest Player Versions
                </motion.h1>
                <motion.p /*variants={fadeUp(0.9)}*/
                 initial="hidden"
                 whileInView="show">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Recusandae iusto minima ad ut id eos accusantium aut, 
                aperiam quis incidunt!
                </motion.p >
                <motion.button /*variants={fadeUp(0.9)}*/
                 initial="hidden"
                 whileInView="show"
                
                className='border-2 border-[#e33343] text-[#e33343]
                px-6 py-2 rounded-md hover:bg-[#e33343] hover:text-white'>
                Shop Now</motion.button>
            </div>
        </div>
        </div>
      </section>
    </>
  )
}

export default Banner
