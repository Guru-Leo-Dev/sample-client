export default function TodoItem({ todo, onToggle, onEdit }) {
  return (
    <div className="flex items-center mb-2">
      <input type="checkbox" checked={todo.completed} onChange={onToggle} />
      <input
        type="text"
        value={todo.text}
        onChange={(e) => onEdit(e.target.value)}
        className="ml-2 flex-1 border-b"
      />
    </div>
  );
}
