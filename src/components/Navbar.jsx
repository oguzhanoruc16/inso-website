import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/inso.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-white shadow-md px-6 py-4 z-50 relative">
      <div className="flex justify-between items-center">
        {/* Logo & Firma Adı */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="İNSO Logo" className="h-10 w-auto" />
          <span className="font-bold text-xl text-primary tracking-wide">İNSO MÜHENDİSLİK</span>
        </Link>

        {/* Hamburger Menü Butonu */}
        <button
          className="md:hidden text-2xl text-gray-700 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Menüyü Aç/Kapat"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Masaüstü Menüsü */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-700 hover:text-primary font-medium">Anasayfa</Link>
          <Link to="/about" className="text-gray-700 hover:text-primary font-medium">Hakkımızda</Link>
          <Link to="/projects" className="text-gray-700 hover:text-primary font-medium">Projelerimiz</Link> {/* ✅ Ekledik */}
          <Link to="/contact" className="text-gray-700 hover:text-primary font-medium">Bize Ulaşın</Link>
        </div>
      </div>

      {/* Mobil Menüsü */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-3 flex flex-col items-start">
          <Link to="/" onClick={toggleMenu} className="text-gray-700 hover:text-primary font-medium">Anasayfa</Link>
          <Link to="/about" onClick={toggleMenu} className="text-gray-700 hover:text-primary font-medium">Hakkımızda</Link>
          <Link to="/projects" onClick={toggleMenu} className="text-gray-700 hover:text-primary font-medium">Projelerimiz</Link> {/* ✅ Ekledik */}
          <Link to="/contact" onClick={toggleMenu} className="text-gray-700 hover:text-primary font-medium">Bize Ulaşın</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
