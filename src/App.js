import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import '@fontsource/lato/400.css';
import '@fontsource/lato/300.css';
import '@fontsource/oxanium/400.css';
import '@fontsource/oxanium/300.css';
import { Home } from './pages/home';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
        <Route path="*" element={<div className="p-4">404 Page Not Found</div>} />
      </Routes>
    </div>
  );
}

export default App;
