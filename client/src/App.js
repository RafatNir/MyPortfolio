import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

// Only Home loads up front; the other pages download when visited
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));

// App: sets up client-side routing; the navbar and footer appear on every page
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Suspense fallback={<p role="status">Loading…</p>}>
          {/* Each route maps a URL path to one of the six pages */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <span>Rafat Islam</span>
        <span>Built with React</span>
      </footer>
    </BrowserRouter>
  );
}

export default App;