import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../store/actions/todos";

function AddTodo() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    const newTodo = { id: Date.now(), title: text.trim(), completed: false };
    dispatch(addTodo(newTodo));

    setText("");
  };

  return (
    <form onSubmit={submit} className="add-todo">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add todo..."
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTodo;
