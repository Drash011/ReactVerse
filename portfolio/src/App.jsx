import "./App.css";

import Header from "./components/Header/Header";
import Slider from "./components/Slider/Slider";
import Work from "./components/Work/Work";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Slider />
        <Work />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
