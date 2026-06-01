import { useState } from "react";
import TodoItem from "./TodoItem";

export default function Card({ card, save, deleteCard }) {
  const [local, setLocal] = useState(card);

  const update = (updates) => {
    const updated = { ...local, ...updates };
    setLocal(updated);
    save(updated);
  };

  return (
    <div
      className={`p-4 rounded shadow-md ${local.bgColor} w-60`}
      onDoubleClick={() => update({ collapsed: !local.collapsed })}
    >
      <div className="flex justify-between mb-2">
        <h3 className="font-bold">{local.title}</h3>
        <div className="flex space-x-1">
          <button onClick={() => update({ collapsed: !local.collapsed })}>
            {local.collapsed ? "🗖" : "🗕"}
          </button>
          <button
            onClick={() => {
              if (local.todos.length >= 10) return alert("Max 10 todos");
              update({
                todos: [...local.todos, { text: "New Todo", completed: false }],
              });
            }}
          >
            ➕
          </button>
          <div className="relative">
            <button>⋮</button>
            <div className="absolute bg-white border rounded shadow mt-1 w-32 hidden group-hover:block">
              <div
                className="p-2 hover:bg-gray-200 cursor-pointer"
                onClick={() => {
                  const color = prompt(
                    "Enter Tailwind bg‑color (e.g. bg-yellow-200):"
                  );
                  if (color) update({ bgColor: color });
                }}
              >
                Change Color
              </div>
              <div
                className="p-2 hover:bg-gray-200 cursor-pointer"
                onClick={() => deleteCard(local._id)}
              >
                Delete
              </div>
            </div>
          </div>
        </div>
      </div>
      {!local.collapsed && (
        <div>
          {local.todos.map((td, i) => (
            <TodoItem
              key={i}
              todo={td}
              onToggle={() => {
                const todos = [...local.todos];
                todos[i].completed = !todos[i].completed;
                update({ todos });
              }}
              onEdit={(text) => {
                const todos = [...local.todos];
                todos[i].text = text;
                update({ todos });
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
