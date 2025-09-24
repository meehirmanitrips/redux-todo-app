import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo } from "../store/actions/todos";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodo(todo.id))}
        />
        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            marginLeft: 8,
          }}
        >
          {todo.title}
        </span>
      </label>
      <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
    </li>
  );
}

export default TodoItem;
