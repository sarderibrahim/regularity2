// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./App";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
const hel = (
  <ul>
    <li>I like React</li>
    <li>I want to be good at it</li>
    <li>I want to be a react developper if possible</li>
  </ul>
);
root.render(
  <>
    <h1>Hello, React!</h1>
    {hel}
  </>
);
