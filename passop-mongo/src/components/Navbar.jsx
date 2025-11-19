import React from 'react'

const Navbar = () => {
  return (
   <nav className="bg-slate-800 text-white w-full">
<div className="max-w-6xl mx-auto flex justify-between items-center py-3 px-4 h-14">

{/* Logo */}
<div className="logo font-bold text-2xl flex-shrink-0">
<span className="text-green-600">&lt;</span>
Pass
<span className="text-green-600">OP/&gt;</span>
</div>

{/* Mobile Menu Button */}
<input id="menu-toggle" type="checkbox" className="hidden peer" />
<label htmlFor="menu-toggle" className="md:hidden cursor-pointer p-2 text-xl">
☰
</label>

{/* Menu Items */}
<ul className="flex-col md:flex-row md:flex hidden peer-checked:flex absolute md:static top-14 left-0 w-full md:w-auto bg-slate-800 md:bg-transparent p-4 md:p-0 gap-5 md:gap-7 z-20">
  <li>
    <a className="hover:font-bold block py-2" href="/">Home</a>
  </li>
  <li>
    <a className="hover:font-bold block py-2" href="#">About</a>
  </li>
  <li>
    <a className="hover:font-bold block py-2" href="#">Contact</a>
  </li>

  {/* GitHub Button for Mobile Dropdown */}
  <li className="md:hidden">
    <button className="flex items-center bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded-md w-full">
      <img className="invert w-6" src="/icons/github.svg" alt="github logo" />
      <span className="font-bold px-2 text-sm">GitHub</span>
    </button>
  </li>
</ul>

{/* GitHub Button Desktop */}
<button className="hidden md:flex text-white rounded-md items-center bg-slate-700 hover:bg-slate-600 px-3 py-1">
  <img className="invert w-6" src="/icons/github.svg" alt="github logo" />
  <span className="font-bold px-2 text-sm">GitHub</span>
</button>

</div>
</nav>
  )
}

export default Navbar