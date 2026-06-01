import { useState } from "react";
import AuthForm from "../components/AuthForm.js";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="border p-8 rounded shadow">
        <AuthForm mode={mode} />
        <p className="mt-4">
          {mode === "login" ? "Need an account?" : "Have an account?"}{" "}
          <button
            className="text-blue-500"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
