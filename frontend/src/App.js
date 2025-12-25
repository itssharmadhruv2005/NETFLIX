import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import TitleDetail from "./pages/TitleDetail";
import Watch from "./pages/Watch";
import MyList from "./pages/MyList";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv-shows" element={<Home />} />
          <Route path="/new" element={<Home />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="/title/:id" element={<TitleDetail />} />
          <Route path="/watch/:id" element={<Watch />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
