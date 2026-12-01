import React from 'react'
import blog1 from "../../assets/blogs/blog1.jpg"
import blog2 from "../../assets/blogs/blog2.png"
import blog3 from "../../assets/blogs/blog3.png"
import blog4 from "../../assets/blogs/blog4.avif"

const BlogsData =[
    {
        id:1,
        title:"Lorem ipsum dolor sit amet consectetur adipiscing elit",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elite adipsicing elit.Recusandae iusto minimaad ut id eos accusantium aut,aperiam quis incidut",
        link:"#",
        img:blog1
    },
    {
        id:2,
        title:"Lorem ipsum dolor sit amet consectetur adipiscing elit",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elite adipsicing elit.Recusandae iusto minimaad ut id eos accusantium aut,aperiam quis incidut",
        link:"#",
        img:blog2
    },
    {
        id:3,
        title:"Lorem ipsum dolor sit amet consectetur adipiscing elit",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elite adipsicing elit.Recusandae iusto minimaad ut id eos accusantium aut,aperiam quis incidut",
        link:"#",
        img:blog3
    },
    {
        id:4,
        title:"Lorem ipsum dolor sit amet consectetur adipiscing elit",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elite adipsicing elit.Recusandae iusto minimaad ut id eos accusantium aut,aperiam quis incidut",
        link:"#",
        img:blog4
    }
]





const Blogs = () => {
  return <>
    <section className='bg-blue-950 font-varela' >
        <div className="container py-14">
            <h1 className='text-3xl font-bold text-center text-white font-poppins pb-8'>Blogs</h1>
            <div className='grid grid-cols-1 sm:grid-cols-4 gap-6'>
                {BlogsData.map((data) =>{
                    return (
                        <div className='flex flex-col items-center justify-center gap-6 
                        p-5 max-w-[300px] shadow-lg rounded-md bg-white hover:translate-y-2 
                        duration-300'>
                            <img src={data.img} alt='' />
                            <div className='space-y-2'>
                                <h1 className='text-xl font-bold line-clamp-2'>{data.title}</h1>
                                <p className='line-clamp-2'>{data.desc}</p>
                            </div>
                            </div>
                            
                    )
                })}
            </div>
        </div>

    </section> 
    </>
}

export default Blogs
