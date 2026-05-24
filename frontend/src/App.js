import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/students"
          element={<Students />}
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;