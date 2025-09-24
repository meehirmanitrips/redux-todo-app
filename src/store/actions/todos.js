import {
  ADD_TODO,
  DELETE_TODO,
  FETCH_TODOS_FAILURE,
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  TOGGLE_TODO,
} from "../../constants";

// In Redux, actions are plain JavaScript objects with a type property (and sometimes payload).
// An action creator is just a function that returns an action object that the reducer uses to decide what action needs to be performed.

export const fetchTodosRequest = () => ({ type: FETCH_TODOS_REQUEST });
export const fetchTodosSuccess = (todos) => ({
  type: FETCH_TODOS_SUCCESS,
  payload: todos,
});
export const fetchTodosError = (error) => ({
  type: FETCH_TODOS_FAILURE,
  payload: error,
});

export const addTodo = (todo) => ({ type: ADD_TODO, payload: todo });
export const toggleTodo = (todoId) => ({ type: TOGGLE_TODO, payload: todoId });
export const deleteTodo = (todoId) => ({ type: DELETE_TODO, payload: todoId });
