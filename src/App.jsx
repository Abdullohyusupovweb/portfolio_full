import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen text-slate-200 bg-[#070914]">
      <Navbar/>
      <main className="max-w-5xl mx-auto px-6 py-12">
        <Hero/><About/><Skills/><Services/><Projects/><Experience/><Contact/>
      </main>
      <Footer/>
    </div>
  )
}
