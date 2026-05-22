import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    // save token
    localStorage.setItem("token", res.data.token);

    // save user
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Login success");

    // redirect
    window.location.href = "/dashboard";
  };

  return (
    <div>
      <h1>Login 🔐</h1>

      <form onSubmit={submit}>
        <input
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;