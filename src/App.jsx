import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Banner from './components/Banner/Banner'
import BannerText from './components/Banner/BannerText'
import Blogs from './components/Blogs/Blogs'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
   <main className='overflow-x-hidden'>
    <Navbar/>
    <Hero/>
    <Banner/>
    <BannerText/>
    <Blogs/>
    <Footer/>
   </main>
  )
}

export default App
