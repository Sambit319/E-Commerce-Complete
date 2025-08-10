import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
function Register() { 
    const navigate = useNavigate();
  const [formdata, setformdata] = useState({
    name: '',
    email: '',
    password: '',
    phonenumber: '',
    address: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = JSON.parse(localStorage.getItem("formdata")) || [];
    const found = data.find((item)=>item.email ===formdata.email)
    if(found){
      alert("User already exists so please login to your account");
        navigate("/login");
      return;
    }
    else{
        alert("Registration Successful now please login to your account");
        setformdata({
            name: '',
            email: '',
            password: '',
            phonenumber: '',
            address: '',
        });
        localStorage.setItem("formdata", JSON.stringify([...data, formdata]));
        console.log("Form submitted successfully", formdata);
        navigate("/login");
    }
    
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
    
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: '400px', borderRadius: '15px' }}>
        <h2 className="text-center mb-4">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              value={formdata.name}
              onChange={changeHandler}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formdata.email}
              onChange={changeHandler}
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
              value={formdata.password}
              onChange={changeHandler}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Phone Number</label>
            <input
              type="tel"
              name="phonenumber"
              className="form-control"
              placeholder="Enter your phone number"
              value={formdata.phonenumber}
              onChange={changeHandler}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Address</label>
            <textarea
              name="address"
              className="form-control"
              placeholder="Enter your address"
              rows="2"
              value={formdata.address}
              onChange={changeHandler}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
          <p className="text-center mt-3">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;

