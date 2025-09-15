
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StoriesList from "./Pages/StoriesList";
import StoryDetail from "./Pages/StoryDetail";
import Navbar from "./Components/Navbar";

const App = () => (
  <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<StoriesList />} />
      <Route path="/stories/:id" element={<StoryDetail />} />
    </Routes>
  </BrowserRouter>
);

export default App;
