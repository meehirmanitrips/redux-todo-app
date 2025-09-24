import { useEffect } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import { fetchTodos } from "./store/thunks/todos";

function App() {
  // useDispatch is a hook from react-redux that gives you access to the store’s dispatch function inside a React component.
  // We use it when we want to send actions to the Redux store.
  // In simple terms:
  // useDispatch = “microphone 🎤” → lets your component talk to the store.
  // You call dispatch(action) to trigger a state change.

  const dispatch = useDispatch();

  //   useSelector is a hook provided by react-redux that lets us read data (state) directly from the Redux store inside a React component.
  // It acts like a bridge between the Redux store and the React component, so the component can access the part of the global state it needs.

  const { loading, error } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="container">
      <h1>Redux Todo</h1>
      <AddTodo />
      <FilterButtons />
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <TodoList />
      )}
    </div>
  );
}

export default App;
