import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './assets/styles/theme.css';
import './assets/styles/responsive.css';
import './App.css';
import About from './components/About';
import Contact from './components/contactUs';
import CookieBanner from "./components/CookieBanner";
import Footer from './components/Footer';
import Header from './components/Header';
import Heizung from './components/Heizung';
import Impressum from './components/Impressum';
import Index from './components/index';
import Nutzungsbedingungen from './components/Nutzungsbedingungen';
import Sanitar from './components/Sanitar';
import ScrollToTop from './components/ScrollToTop';
import Services from './components/Service';
import Wartung from './components/Wartung';

function App() {
  return (
    <Router>
      <div className="App">
        <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
        <Header />
        <CookieBanner />
        <ScrollToTop />
        <main id="main-content" className="site-main">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/notdienst" element={<About />} />
            <Route path="/bäder" element={<Services />} />
            <Route path="/heizungsanlage" element={<Footer />} />
            <Route path="/weißhaupt" element={<Index />} />
            <Route path="/pfullingen" element={<Contact />} />
            <Route path="/heizung" element={<Heizung />} />
            <Route path="/sanitär" element={<Sanitar />} />
            <Route path="/reutlingen" element={<Wartung />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/nutzungsbedingungen" element={<Nutzungsbedingungen />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
