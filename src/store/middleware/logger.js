// Middleware in Redux is basically a function that sits between dispatching an action and the moment it reaches the reducer.
// It lets us intercept, modify, or perform side effects on actions before they get to the reducer.
// In simple words: Middleware is like a checkpoint for actions where we can log, delay, or handle async work.

// How it works:
// store → gives access to state and dispatch.
// next → passes the action forward (to next middleware or reducer).
// action → the current action being dispatched.

// What is Currying in JavaScript?
// Currying is a technique where a function doesn’t take all its arguments at once.
// Instead, it takes one argument at a time and returns another function until all arguments are provided.

// How does Currying relate to Redux Middleware?
// Redux middleware uses currying to break down the logic into layers:
// First function gets store.
// Second function gets next (the next step in chain).
// Third function gets action.
// This structure makes middleware composable and reusable, because each layer handles only one responsibility.

const logger = (store) => (next) => (action) => {
  console.log("Prev state:", store.getState());
  console.log("Action payload: ", action.payload);
  const result = next(action);
  console.log("Next state: ", store.getState());
  return result;
};

export default logger;
