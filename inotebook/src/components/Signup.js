import React, { useState } from 'react'
import {useNavigate } from 'react-router-dom';

const Signup = (props) => {
  const [credential , setCredential] = useState({name:'',email:'',password:'',cpassword:''});
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const {name,email,password} = credential;
      const response = await fetch(`${process.env.REACT_APP_HOST}/api/auth/createuser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      // Validate the HTTP response status
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json(); 
      console.log('Response data:', data);
      if(data.Success){
        // Save the auth token and redirect
        localStorage.setItem('token',data.jwtauthtoken);
        navigate("/login"); 
        props.showAlert("Account Credeated Successfully","success")
      }
      else{
        console.log("bjasgjgasj");
        props.showAlert("Invalid Details","dander")
      }
    } catch (error) {
      console.error('Error occurred:', error);
    }
  };
const onChange = (e)=>{
  setCredential({...credential,[e.target.name]:e.target.value})
}
  return (
    <div className='container'>
      <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label htmlFor="name" className="form-label">Name</label>
    <input type="text" className="form-control" id="name" name="name" aria-describedby="nameHelp" onChange={onChange}/>
  </div>
  <div className="mb-3">
    <label htmlFor="email" className="form-label">Email address</label>
    <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" onChange={onChange}/>
  </div>
  <div className="mb-3">
    <label htmlFor="password" className="form-label">Password</label>
    <input type="password" className="form-control" id="password" name="password" required minLength={5} onChange={onChange}/>
  </div>
  <div className="mb-3">
    <label htmlFor="cpassword" className="form-label">Confirm Password</label>
    <input type="password" className="form-control" id="cpassword" name="cpassword" required minLength={5} onChange={onChange}/>
  </div>
  
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
    </div>
  )
}

export default Signup
