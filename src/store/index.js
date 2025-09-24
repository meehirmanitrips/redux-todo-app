import { applyMiddleware, combineReducers, createStore } from "redux";
import filterReducer from "./reducers/filter";
import todoReducer from "./reducers/todos";
import logger from "./middleware/logger";
import { thunk } from "redux-thunk";

const rootReducer = combineReducers({
  todos: todoReducer,
  filter: filterReducer,
});

// createStore is a function provided by Redux to create the Redux store.
// The store is the central place that holds your entire application state.
// Essentially, it sets up Redux to start managing your app state.

// The store has 4 main responsibilities:
// 1 - Holds the application state
// 2 - Dispatches actions
// 3 - Registers listeners
// 4 - Handles replacement of the reducer

const store = createStore(rootReducer, applyMiddleware(logger, thunk));

export default store;
