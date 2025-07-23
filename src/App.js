import { Routes, Route } from 'react-router-dom';
import './App.css';
import '@fontsource/lato/400.css';
import '@fontsource/lato/300.css';
import '@fontsource/oxanium/400.css';
import '@fontsource/oxanium/300.css';
import { Home } from './pages/home';
import { AboutUs } from './pages/about-us';
import { ContactUs } from './pages/contact-us';
import 'leaflet/dist/leaflet.css';
import Login from './pages/login';


function App() {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<div className="p-4">404 Page Not Found</div>} />
      </Routes>
    </div>
  );
}

export default App;
