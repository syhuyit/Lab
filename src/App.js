import { Container } from "react-bootstrap";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuLab from "./components/MenuLab";
import Director from "./components/Director";
import Producers from "./components/Producers";
import Stars from "./components/Stars";
import Movies from "./components/Movies";
import Genres from "./components/Genres";

function App() {
  return (
    <BrowserRouter>
      <Container>
        <MenuLab />
        <Routes>
          <Route path="/director" element={<Director />} />
          <Route path="/producers" element={<Producers />} />
          <Route path="/stars" element={<Stars />} />
          <Route path="/genres" element={<Genres />} />
          <Route path="/movies" element={<Movies />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
