// main.jsx

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext"; // <-- Import ThemeProvider

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      {/* <ThemeProvider> */}
        <App />
        <Toaster />
      {/* </ThemeProvider> */}
    </Provider>
  </StrictMode>
);
