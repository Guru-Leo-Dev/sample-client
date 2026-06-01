import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Card from "../components/Card";

export default function Dashboard() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios
      .get("/api/cards", { headers: authHeader() })
      .then((r) => setCards(r.data));
  }, []);

  const addCard = async () => {
    if (cards.length >= 10) return alert("Max 10 cards");
    const res = await axios.post(
      "/api/cards",
      { title: "New Card" },
      { headers: authHeader() }
    );
    setCards((prev) => [...prev, res.data]);
  };

  const saveCard = (updated) => {
    setCards(cards.map((c) => (c._id === updated._id ? updated : c)));
    axios.patch(`/api/cards/${updated._id}`, updated, {
      headers: authHeader(),
    });
  };

  const deleteCard = (_id) => {
    setCards(cards.filter((c) => c._id !== _id));
    axios.delete(`/api/cards/${_id}`, { headers: authHeader() });
  };

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-4 overflow-auto">
          <div className="flex gap-4 flex-wrap">
            {cards.map((card) => (
              <Card
                key={card._id}
                card={card}
                save={saveCard}
                deleteCard={deleteCard}
              />
            ))}
            {cards.length < 10 && (
              <button
                onClick={addCard}
                className="h-40 w-60 border-dashed border-2 border-gray-400 flex items-center justify-center text-gray-500"
              >
                + Add Card
              </button>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function authHeader() {
  return { Authorization: "Bearer " + localStorage.getItem("token") };
}
