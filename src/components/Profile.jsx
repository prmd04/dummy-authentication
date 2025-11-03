import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


const Profile = () => {
  const navigate = useNavigate();
  const token = JSON.parse(localStorage.getItem("user")).token;
  const [data,setData] = useState({});

  useEffect(()=>{
    async function getData(){
      try{
        const respone = await fetch('https://dummyjson.com/auth/me',{
          method:"GET",
          headers:{
            'Authorization':`Bearer ${token}`
          }
        })

        if(!respone.ok){
          throw new Error("network call fails")
        }
        const data = await respone.json();
        setData(data);

      }
      catch(e){
        console.log(e.message);
      }

    }
    getData();
  },[])

  const handleClick =()=>{
    localStorage.clear();
    navigate('/');
  }

  console.log(data);
  
  return (
    <div className='profile-container'>
      <h1>Profile</h1>
      <div className="info-container">
        <p>Name: <span>{data.firstName} {data.lastName}</span></p>
        <p>Email: <span>{data.email}</span></p>
        <p>Password: <span>{data.password}</span></p>
        <button onClick={handleClick}>Logout</button>
      </div>
    </div>
  )
}

export default Profile