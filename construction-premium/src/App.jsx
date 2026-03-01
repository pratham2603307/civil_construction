import { Routes, Route } from "react-router-dom";

import Loader from "./Components/Layout/loader/Loader";
import Header from "./Components/Layout/header/Header";
import Footer from "./Components/Layout/footer/Footer";
import BackToTop from "./Components/Layout/backtotop/BackToTop";

import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Projects from "./pages/projects/Projects";
import Contact from "./pages/contact/Contact";

function App() {
  return (
    <>
      <Loader />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;