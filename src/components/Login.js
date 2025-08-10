import React from 'react'
import {useState} from 'react';
import { useNavigate} from 'react-router-dom';
function Login() {
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        email:'',
        password:'',
    })
    const handleSubmit = (e)=>{
        e.preventDefault();
        const formdata = JSON.parse(localStorage.getItem("formdata")) || [];
        const user = formdata.find((user) => user.email === loginData.email && user.password === loginData.password);
        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(loginData));
            alert("Login successful!");
            navigate("/products");

        } else {
            alert("Invalid email or password.");
        }
    }
    const handleChange = (e)=>{
        const {name,value} = e.target;
        setLoginData((prev)=>({...prev,[name]:value}));
    }
  return (
    <div>
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: '350px', borderRadius: '15px' }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
              required
            />
          </div>


          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
    </div>
  )
}

export default Login
