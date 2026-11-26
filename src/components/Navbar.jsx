import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../context/ThemeContext'

const Navbar = () => {

  const [theme] = useContext(ThemeDataContext)

  return (
    <div className={theme}>
        <h2>Sheryians</h2>
        <Nav2 />
    </div>
  )
}

export default Navbar

// 'text-4xl font-bold bg-fuchsia-950 flex justify-between p-10' 

