import React from 'react'
export default function Navbar(){
 return (
  <header className="sticky top-0 z-30 bg-gradient-to-b from-[#00000066] to-transparent backdrop-blur-md">
    <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <div className="text-xl font-semibold text-white">Asadbek</div>
      <ul className="flex gap-6 text-slate-300">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
 )
}