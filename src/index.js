import React from "react";
import ReactDOM from "react-dom/client"; // ✅ Use React 18 method
import App from "./App"; // ✅ Ensure App.js is correctly imported
import "./index.css";
import "./firebase"; // Ensure Firebase initializes
import "./style.css"; 
import "./AuthForm.css"; 
import "./components/Upload.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
console.log("✅ Index.js Loaded!"); // Debugging
root.render(<App />);
