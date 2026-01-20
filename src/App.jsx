import { useState } from 'react'

import './App.css'



import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
