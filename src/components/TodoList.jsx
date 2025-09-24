import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

function TodoList() {
  const { items } = useSelector((state) => state.todos);
  const filter = useSelector((state) => state.filter);

  const visible = items.filter((todo) => {
    if (filter === "ALL") return true;
    if (filter === "COMPLETED") return todo.completed;
    if (filter === "PENDING") return !todo.completed;
    return true;
  });

  if (!visible.length) return <p>No todos.</p>;

  return (
    <ul className="todo-list">
      {visible.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}

export default TodoList;
