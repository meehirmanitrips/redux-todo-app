import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./store/index.js";

// The <Provider> is a special React component from react-redux that makes the Redux store available to all components in the app.
// It uses React’s Context API under the hood to pass the store down, so any component can access it with hooks like useSelector and useDispatch

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
