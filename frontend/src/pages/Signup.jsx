import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function Signup() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, SetError] = useState(null);
  const navigation = useNavigate();

  async function handleSubmition(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/signup", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
      })
      const data = await res.json();
      if (!res.ok) {
        SetError(data.error || 'Signup Failed')
        return;
      }

      navigation('/login');
    } catch (error) {
      SetError("Something went worong *Signup*");
    }
  }
  return (
    <>
      <form onSubmit={handleSubmition} method="post">
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <p>Already Have an Account ?</p>
        <Link to="/login">Login</Link>
        <button type="submit">Sign Up</button>
      </form>
    </>
  );
}

export default Signup;