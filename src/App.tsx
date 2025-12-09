// src/App.tsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MusicPage from "./pages/Music"; // The new page you created
import GalleryPage from "./pages/Gallery";
import ProductDesignerHero from "./pages/ProductDesignerHero";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/music" element={<MusicPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/home" element={<ProductDesignerHero />} />
    </Routes>
  );
}

export default App;
