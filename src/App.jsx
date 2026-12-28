import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { ToastProvider } from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Service from "./pages/Service.jsx";
import Projects from "./pages/Projects.jsx";
import Pricing from "./pages/Pricing.jsx";
import Financing from "./pages/Financing.jsx";
import Area from "./pages/Area.jsx";
import About from "./pages/About.jsx";
import Faq from "./pages/Faq.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";
import Book from "./pages/Book.jsx";
import NotFound from "./pages/NotFound.jsx";

/* A new page starts at its top, as it would on a website that loads each page. */
function StartAtTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ToastProvider>
      <StartAtTop />
      <p className="notice">A made-up company for testing. Nothing here is real: no work is offered and no booking is sent.</p>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Service />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Projects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/financing" element={<Financing />} />
          <Route path="/service-area" element={<Area />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ToastProvider>
  );
}
