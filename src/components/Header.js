import { useNavigate } from "react-router-dom";
export default function Header() {
  const nav = useNavigate();
  return (
    <header className="flex justify-between items-center p-4 border-b">
      <h1 className="text-xl font-bold">My Trello App</h1>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          nav("/auth");
        }}
      >
        Logout
      </button>
    </header>
  );
}
