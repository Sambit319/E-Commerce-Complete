import React from 'react'
import {useState,useEffect} from 'react';
function UserProfile({currentUserEmail}) {
    const [currentUserData, setcurrentUserData] = useState(null);
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("formdata")) || [];
        const currentUser = user.find((item)=> item.email === currentUserEmail);
        setcurrentUserData(currentUser); 
    }, [currentUserEmail]);
  return (
    <div>
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            {currentUserData ? (
                <div className="card p-4" style={{ width: '400px', borderRadius: '15px' }}>
                    <h2 className="text-center mb-4">User Profile</h2>
                    <p><strong>Name:</strong> {currentUserData.name}</p>
                    <p><strong>Email:</strong> {currentUserData.email}</p>
                    <p><strong>Address:</strong> {currentUserData.address}</p>
                    <p><strong>Phone Number:</strong> {currentUserData.phonenumber}</p>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    </div>
  )
}

export default UserProfile
