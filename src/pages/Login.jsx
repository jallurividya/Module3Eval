import React, { useState } from 'react'
import { useAuth } from '../context/authContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e)=>{
        e.preventDefault()
        if(email === "admin@gmail.com" && password === "admin1234"){
            login({email})
            alert("Admin login successful")
            navigate('/admin')
        }
        else if(email === "customer@gmail.com" && password === "customer1234"){
            login({email})
            alert("Customer login successful")
            navigate('/customer')
        }
        else{
            alert("Invalid email or password")
        }
    }

  return (
    <div>
        <h2>Login Form</h2>
        <form onSubmit={handleSubmit}>
            <input type="email" name='email' value={email} placeholder='enter an email' onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" name='password' value={password} placeholder='enter the password' onChange={(e)=>setPassword(e.target.value)} />
            <button type='submit'>Login</button>
        </form>

    </div>
  )
}

export default Login