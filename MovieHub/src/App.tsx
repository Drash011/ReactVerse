
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home() {
  return <div>MovieHub Home Page</div>;
}

function Movies() {
  return <div>Movies Page</div>;
}

function TVShows() {
  return <div>TV Shows Page</div>;
}

function Watchlist() {
  return <div>Watchlist Page</div>;
}

function NotFound() {
  return <div>404 - Page Not Found</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv-shows" element={<TVShows />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
