import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import MusicController from "./components/MusicController";
import Home from "./pages/Home";
import Artist from "./pages/Artist";
import useSongs from "./hooks/useSongs";

function App() {
  const songs = useSongs();

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="h-screen bg-[#0f1117] overflow-hidden">
      <div className="flex h-[calc(100vh-96px)] p-4 gap-4">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                songs={songs}
                setCurrentIndex={setCurrentIndex}
              />
            }
          />

          <Route path="/artist" element={<Artist />} />
        </Routes>
      </div>

      <MusicController
        songs={songs}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </div>
  );
}

export default App;