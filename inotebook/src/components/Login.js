import React, { useState } from 'react'
import {useNavigate } from 'react-router-dom';
const Login = (props) => {
  const [credential , setCredential] = useState({email:'',password:''});
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(process.env.REACT_APP_HOST);

    try {
      const response = await fetch(`${process.env.REACT_APP_HOST}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: credential.email,
          password: credential.password,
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
        navigate("/");
        props.showAlert("Login Successfully","success")
      }
      else{
        props.showAlert("Invalid Credentials","dander")
      }
    } catch (error) {
      console.error('Error occurred:', error);
    }
  };
const onChange = (e)=>{
  setCredential({...credential,[e.target.name]:e.target.value})
}
  return (
    <div>
     <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label htmlFor="email" className="form-label">Email address</label>
    <input type="email" className="form-control" id="email" name='email' value={credential.email} aria-describedby="emailHelp" onChange={onChange} />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label htmlFor="password" className="form-label">Password</label>
    <input type="password" className="form-control" id="password" value={credential.password} name='password' required minLength={5} onChange={onChange} />
  </div>
 
  <button type="submit" className="btn btn-primary" >Submit</button>
</form>
    </div>
  )
}

export default Login
