import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success,setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (userName.length < 3) {
      setError("username must be atleast 3 character");
      return;
    }
    if (password.length < 5) {
      setError("password should be at least 5 character");
      return;
    }
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: userName,
        password: password,
        expiresInMins: 30,
      }),
    });
    const res = await response.json();
    if (!response.ok) {
      console.log(res);
      setError(`${res.message} try again` || "Login failed try again");
      setUserName("");
      setPassword("");
      return;
    } else {
      setError('');
      localStorage.setItem(
        "user",
        JSON.stringify({ token: res.accessToken, id: res.id })
      );
      
      setSuccess('Login Successfull. redirecting ...')

      setTimeout(()=>{
        navigate('/profile');
      },2000)
    }
  };

  return (
    <div className="main-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="input-groups">
          <input
            type="text"
            onChange={(e) => setUserName(e.target.value)}
            value={userName}
          />
          <label>UserName</label>
        </div>
        <div className="input-groups">
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <label>Password</label>
        </div>
        {error.length > 0 && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
