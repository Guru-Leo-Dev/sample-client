import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthForm({ mode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`/api/auth/${mode}`, { email, password });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      alert(err.response?.data.error || "Error");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto">
      <h2 className="text-2xl mb-4">
        {mode === "login" ? "Login" : "Register"}
      </h2>
      <input
        type="email"
        required
        placeholder="Email"
        className="mb-2 block w-full p-2 border rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        required
        placeholder="Password"
        className="mb-4 block w-full p-2 border rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="bg-blue-500 text-white py-2 px-4 rounded w-full">
        {mode === "login" ? "Login" : "Register"}
      </button>
    </form>
  );
}
