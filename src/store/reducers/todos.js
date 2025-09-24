import {
  ADD_TODO,
  DELETE_TODO,
  FETCH_TODOS_FAILURE,
  FETCH_TODOS_REQUEST,
  FETCH_TODOS_SUCCESS,
  TOGGLE_TODO,
} from "../../constants";

const initalState = {
  items: [],
  loading: false,
  error: null,
};

// A reducer is a pure function that takes the current state and an action and returns a new state.
// Think of it as a state updater. Redux doesn’t allow direct state mutation, so reducers compute the next state based on the action.

// state → current state of the app or slice.
// action → object describing what happened ({ type, payload }).
// return → the new state.

// Important: Reducers must be pure functions:
// Given the same input (state + action), they always return the same output.
// They don’t mutate state directly; they create a new state object.

export default function todoReducer(state = initalState, action) {
  switch (action.type) {
    case FETCH_TODOS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_TODOS_SUCCESS:
      return { ...state, loading: false, items: action.payload };
    case FETCH_TODOS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case ADD_TODO:
      return {
        ...state,
        loading: false,
        items: [...state.items, action.payload],
      };
    case TOGGLE_TODO:
      return {
        ...state,
        loading: false,
        items: state.items.map((item) =>
          item.id === action.payload
            ? { ...item, completed: !item.completed }
            : item,
        ),
      };
    case DELETE_TODO:
      return {
        ...state,
        loading: false,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
}
