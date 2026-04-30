import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });

  const handleLogin = () => {
    const ok = login(form.username, form.password);
    if (ok) navigate("/");
    else alert("Invalid Credentials");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: "300px", margin: "100px auto" }}>
        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        /><br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        /><br /><br />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}