import React from 'react'


function Header() {
  return (
    <nav className="bg-black text-white flex justify-between p-4">
      <h1 className="text-xl font-bold">SneakerStore</h1>
      <ul className="flex gap-6">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/login">Login</a></li>
      </ul>
    </nav>
    )
}

export default Header