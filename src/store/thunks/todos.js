import { FETCH_TODOS_URL } from "../../constants";
import {
  fetchTodosError,
  fetchTodosRequest,
  fetchTodosSuccess,
} from "../actions/todos";

// WHat is thunks?
// A thunk is a function that wraps another function to delay its execution. In Redux, thunks allow us to write action creators that return functions instead of plain action objects, enabling asynchronous logic like API calls, timers, or complex synchronous logic before dispatching a normal action.

// Why do we use thunks?
// Redux by default only supports synchronous actions, but real applications often need asynchronous operations. Thunks allow us to:
// 1: Handle async tasks like fetching data from an API.
// 2: Dispatch multiple actions from one function, e.g., a loading state → success or error.
// 3: Keep reducers pure (reducers remain synchronous and side-effect free).

// How do thunks work?
// 1: Install and apply Redux Thunk middleware to the store.
// 2: Write a thunk action creator that returns a function with dispatch as argument.
// 3: Inside that function, perform async logic and dispatch normal actions based on the result.

export const fetchTodos = () => {
  return async (dispatch) => {
    dispatch(fetchTodosRequest());

    try {
      const res = await fetch(FETCH_TODOS_URL);

      if (!res.ok) throw new Error("Could not fetch todos from api");

      const data = await res.json();

      const normalizedData = data.map((todo) => ({
        id: todo.id,
        title: todo.title,
        completed: todo.completed,
      }));
      dispatch(fetchTodosSuccess(normalizedData));
    } catch (error) {
      dispatch(fetchTodosError(error.message));
    }
  };
};
