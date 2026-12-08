import React from 'react'

const Header = () => {
  return (
    <div className='flex justify-between items-end'>
        <h1 className='text-xl font-semibold'>hello, <br /> <span className='text-4xl'>Akash 🫣</span></h1>
        <button className=' font-semibold bg-amber-600 px-4 py-1 rounded-l'> LOG OUT</button>
    </div>
  )
}

export default Header