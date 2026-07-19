import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [name,SetName] = useState('');
  const [password,SetPassword] = useState('');
  const [err,SetError] = useState(null);
  
  const handleSubmition = async(e)=>{
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/login",{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name,password})
      });
      const data =await  res.json();

      if(!res.ok){
        SetError(data.error || 'Signup Failed');
        return;
      }
      navigate("/dashboard");
    } catch (error) {
           SetError(error.message || "Login Failed");

    }
  }
  return (
    <>

      <form onSubmit={handleSubmition} method="POST">
        <div>
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            name="username"
            value={name}
            onChange={(e)=>SetName(e.target.value)}
            placeholder="Enter username"
            />
        </div>

        <br />
        <div>
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e)=>SetPassword(e.target.value)}
            placeholder="Enter password"
            />
        </div>

        <br />

        <button type="submit">Login</button>
      </form>
  </>

  );
}

export default Login;