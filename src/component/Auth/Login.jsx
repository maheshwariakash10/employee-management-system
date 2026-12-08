import React from 'react'
import { useState } from 'react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmail=(e)=>{
        setEmail(e.target.value);
    }
    const handlePassword=(e)=>{
        setPassword(e.target.value);
    }

    const submitHandler=(e)=>{
        e.preventDefault();
        console.log("hello guyss");
        console.log("Email is " +email);
        console.log("password is " +password);

        setEmail(""); setPassword("")

    }

  return (
    <div className=' flex items-center justify-center h-screen w-screen'>
        <div  className=' border-2 border-red-800 py-20 px-30 rounded-4xl'>
            <h1 className='mb-10 text-2xl'>Login</h1>
            <form
            onSubmit={(e)=>submitHandler(e)}
            
            className='flex flex-col items-center justify-center gap-6  '
            >
                <input required type="email"  placeholder=' Enter your email'  value={email}  onChange={handleEmail} className='border-2 border-red-700 py-2 px-8 rounded-full  outline-none text-xl'/>

                <input  required type="password" placeholder=' Enter your pasword' value={password} onChange={handlePassword} className='border-2 border-red-700  py-2 px-8 rounded-full outline-none text-xl' />

                <button className='borde-2 border-emerald-500 rounded- py-1.5 px-7 rounded-full bg-emerald-700 '> Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login